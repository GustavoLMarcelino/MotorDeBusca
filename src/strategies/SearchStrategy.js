class SearchStrategy {
  search(_text, _pattern) {
    throw new Error('Método search(text, pattern) deve ser implementado pela estratégia.');
  }
}

module.exports = SearchStrategy;
