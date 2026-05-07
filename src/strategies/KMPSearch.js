const SearchStrategy = require('./SearchStrategy');
const SearchResult = require('./SearchResult');

class KMPSearch extends SearchStrategy {
  buildLps(pattern) {
    const lps = new Array(pattern.length).fill(0);
    let length = 0;
    let i = 1;

    while (i < pattern.length) {
      if (pattern[i] === pattern[length]) {
        length++;
        lps[i] = length;
        i++;
      } else if (length !== 0) {
        length = lps[length - 1];
      } else {
        lps[i] = 0;
        i++;
      }
    }

    return lps;
  }

  search(text, pattern) {
    const start = performance.now();
    const positions = [];
    const n = text.length;
    const m = pattern.length;

    if (m === 0 || m > n) {
      return new SearchResult({ positions, executionTimeMs: performance.now() - start, textSize: n, patternSize: m });
    }

    const lps = this.buildLps(pattern);
    let i = 0;
    let j = 0;

    while (i < n) {
      if (text[i] === pattern[j]) {
        i++;
        j++;
      }

      if (j === m) {
        positions.push(i - j);
        j = lps[j - 1];
      } else if (i < n && text[i] !== pattern[j]) {
        if (j !== 0) {
          j = lps[j - 1];
        } else {
          i++;
        }
      }
    }

    return new SearchResult({ positions, executionTimeMs: performance.now() - start, textSize: n, patternSize: m });
  }
}

module.exports = KMPSearch;
