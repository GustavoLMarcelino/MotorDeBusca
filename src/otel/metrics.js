const { metrics } = require('@opentelemetry/api');

const meter = metrics.getMeter('motor-busca-meter');

const searchDurationMs = meter.createHistogram('search_duration_ms', {
  description: 'Tempo de execução da busca em milissegundos'
});

const searchRequestsTotal = meter.createCounter('search_requests_total', {
  description: 'Quantidade total de buscas realizadas'
});

const documentSizeChars = meter.createHistogram('document_size_chars', {
  description: 'Tamanho do documento pesquisado em caracteres'
});

module.exports = {
  searchDurationMs,
  searchRequestsTotal,
  documentSizeChars
};
