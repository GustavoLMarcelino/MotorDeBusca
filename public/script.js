const form = document.getElementById('searchForm');

const fields = {
  status: document.getElementById('status'),
  found: document.getElementById('found'),
  time: document.getElementById('time'),
  occurrences: document.getElementById('occurrences'),
  textSize: document.getElementById('textSize'),
  patternSize: document.getElementById('patternSize'),
  positions: document.getElementById('positions')
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const data = new FormData(form);
  fields.status.textContent = 'Executando busca...';

  try {
    const response = await fetch('/api/search', {
      method: 'POST',
      body: data
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'Erro ao executar busca.');
    }

    fields.status.textContent = 'Busca finalizada com sucesso.';
    fields.found.textContent = result.found ? 'Sim' : 'Não';
    fields.time.textContent = result.executionTimeMs;
    fields.occurrences.textContent = result.occurrences;
    fields.textSize.textContent = result.textSize;
    fields.patternSize.textContent = result.patternSize;
    fields.positions.textContent = JSON.stringify(result.positions, null, 2);
  } catch (error) {
    fields.status.textContent = error.message;
    fields.found.textContent = '-';
    fields.time.textContent = '-';
    fields.occurrences.textContent = '-';
    fields.textSize.textContent = '-';
    fields.patternSize.textContent = '-';
    fields.positions.textContent = '[]';
  }
});
