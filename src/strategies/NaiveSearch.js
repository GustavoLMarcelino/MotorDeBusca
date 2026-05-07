const SearchStrategy = require('./SearchStrategy');
const SearchResult = require('./SearchResult');

class NaiveSearch extends SearchStrategy {
  search(text, pattern) {
    const start = performance.now();
    const positions = [];
    const n = text.length;
    const m = pattern.length;

    if (m === 0 || m > n) {
      return new SearchResult({ positions, executionTimeMs: performance.now() - start, textSize: n, patternSize: m });
    }

    for (let i = 0; i <= n - m; i++) {
      let j = 0;
      while (j < m && text[i + j] === pattern[j]) {
        j++;
      }
      if (j === m) {
        positions.push(i);
      }
    }

    return new SearchResult({ positions, executionTimeMs: performance.now() - start, textSize: n, patternSize: m });
  }
}

module.exports = NaiveSearch;
