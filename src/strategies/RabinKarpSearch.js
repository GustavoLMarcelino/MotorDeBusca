const SearchStrategy = require('./SearchStrategy');
const SearchResult = require('./SearchResult');

class RabinKarpSearch extends SearchStrategy {
  constructor() {
    super();
    this.base = 256;
    this.prime = 101;
  }

  search(text, pattern) {
    const start = performance.now();
    const positions = [];
    const n = text.length;
    const m = pattern.length;

    if (m === 0 || m > n) {
      return new SearchResult({ positions, executionTimeMs: performance.now() - start, textSize: n, patternSize: m });
    }

    let patternHash = 0;
    let windowHash = 0;
    let highestBasePower = 1;

    for (let i = 0; i < m - 1; i++) {
      highestBasePower = (highestBasePower * this.base) % this.prime;
    }

    for (let i = 0; i < m; i++) {
      patternHash = (this.base * patternHash + pattern.charCodeAt(i)) % this.prime;
      windowHash = (this.base * windowHash + text.charCodeAt(i)) % this.prime;
    }

    for (let i = 0; i <= n - m; i++) {
      if (patternHash === windowHash) {
        let match = true;
        for (let j = 0; j < m; j++) {
          if (text[i + j] !== pattern[j]) {
            match = false;
            break;
          }
        }
        if (match) positions.push(i);
      }

      if (i < n - m) {
        windowHash = (
          this.base * (windowHash - text.charCodeAt(i) * highestBasePower) + text.charCodeAt(i + m)
        ) % this.prime;

        if (windowHash < 0) windowHash += this.prime;
      }
    }

    return new SearchResult({ positions, executionTimeMs: performance.now() - start, textSize: n, patternSize: m });
  }
}

module.exports = RabinKarpSearch;
