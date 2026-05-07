require('./otel/instrumentation');

const path = require('path');
const fs = require('fs');
const express = require('express');
const multer = require('multer');
const { trace, SpanStatusCode } = require('@opentelemetry/api');
const { getStrategy, listAlgorithms } = require('./searchContext');
const { searchDurationMs, searchRequestsTotal, documentSizeChars } = require('./otel/metrics');

const app = express();
const port = process.env.PORT || 3000;
const upload = multer({ dest: path.join(__dirname, '..', 'uploads') });
const tracer = trace.getTracer('motor-busca-tracer');

app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(express.json());

app.get('/api/algorithms', (_req, res) => {
  res.json({ algorithms: listAlgorithms() });
});

app.post('/api/search', upload.single('document'), async (req, res) => {
  const rootSpan = tracer.startSpan('search_request');

  try {
    const algorithm = req.body.algorithm;
    const pattern = req.body.pattern || '';

    if (!req.file) {
      return res.status(400).json({ error: 'Arquivo TXT é obrigatório.' });
    }

    if (!pattern) {
      return res.status(400).json({ error: 'Informe um termo ou trecho para pesquisar.' });
    }

    if (!req.file.originalname.toLowerCase().endsWith('.txt')) {
      return res.status(400).json({ error: 'Nesta versão o upload obrigatório aceita apenas TXT.' });
    }

    let text = '';
    await tracer.startActiveSpan('file_reading', async (span) => {
      try {
        text = await fs.promises.readFile(req.file.path, 'utf8');
        span.setAttribute('document.size_chars', text.length);
      } finally {
        span.end();
      }
    });

    // Normalizar para case-insensitive: converter para minúsculo para a busca
    const textNormalized = text.toLowerCase();
    const patternNormalized = pattern.toLowerCase();

    const n = textNormalized.length;
    const m = patternNormalized.length;
    console.log(`[INÍCIO] algoritmo=${algorithm} N=${n} M=${m} (busca case-insensitive)`);

    const strategy = getStrategy(algorithm);
    let result;

    await tracer.startActiveSpan('algorithm_execution', async (span) => {
      try {
        span.setAttribute('search.algorithm', algorithm);
        span.setAttribute('search.text_size', n);
        span.setAttribute('search.pattern_size', m);
        result = strategy.search(textNormalized, patternNormalized);
        span.setAttribute('search.found', result.found);
        span.setAttribute('search.occurrences', result.occurrences);
      } catch (error) {
        span.recordException(error);
        span.setStatus({ code: SpanStatusCode.ERROR, message: error.message });
        throw error;
      } finally {
        span.end();
      }
    });

    await tracer.startActiveSpan('result_formatting', async (span) => {
      span.setAttribute('result.found', result.found);
      span.setAttribute('result.occurrences', result.occurrences);
      span.end();
    });

    const labels = { algorithm, found: String(result.found) };
    searchDurationMs.record(result.executionTimeMs, labels);
    searchRequestsTotal.add(1, labels);
    documentSizeChars.record(n, { algorithm });

    console.log(`[FIM] algoritmo=${algorithm} tempo_ms=${result.executionTimeMs} ocorrencias=${result.occurrences}`);

    fs.promises.unlink(req.file.path).catch(() => {});

    rootSpan.setAttribute('search.algorithm', algorithm);
    rootSpan.setAttribute('search.found', result.found);
    rootSpan.setAttribute('search.duration_ms', result.executionTimeMs);
    rootSpan.end();

    return res.json({ algorithm, pattern, searchType: 'case-insensitive', ...result });
  } catch (error) {
    rootSpan.recordException(error);
    rootSpan.setStatus({ code: SpanStatusCode.ERROR, message: error.message });
    rootSpan.end();

    if (req.file) fs.promises.unlink(req.file.path).catch(() => {});
    return res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Motor de busca rodando em http://localhost:${port}`);
});
