const SearchStrategy = require('./SearchStrategy');
const SearchResult = require('./SearchResult');

class BoyerMooreSearch extends SearchStrategy {
  buildBadCharTable(pattern) {
    const table = new Map();
    for (let i = 0; i < pattern.length; i++) {
      table.set(pattern[i], i);
    }
    return table;
  }

  search(text, pattern) {
    const start = performance.now();
    const positions = [];
    const n = text.length;
    const m = pattern.length;

    if (m === 0 || m > n) {
      return new SearchResult({ positions, executionTimeMs: performance.now() - start, textSize: n, patternSize: m });
    }

    const badCharTable = this.buildBadCharTable(pattern);
    let shift = 0;

    while (shift <= n - m) {
      let j = m - 1;

      while (j >= 0 && pattern[j] === text[shift + j]) {
        j--;
      }

      if (j < 0) {
        positions.push(shift);
        shift += shift + m < n ? m - (badCharTable.get(text[shift + m]) ?? -1) : 1;
      } else {
        const badCharIndex = badCharTable.get(text[shift + j]) ?? -1;
        shift += Math.max(1, j - badCharIndex);
      }
    }

    return new SearchResult({ positions, executionTimeMs: performance.now() - start, textSize: n, patternSize: m });
  }
}

module.exports = BoyerMooreSearch;
