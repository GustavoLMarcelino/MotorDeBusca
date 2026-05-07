class SearchResult {
  constructor({ positions, executionTimeMs, textSize, patternSize }) {
    this.found = positions.length > 0;
    this.occurrences = positions.length;
    this.positions = positions;
    this.executionTimeMs = Number(executionTimeMs.toFixed(4));
    this.textSize = textSize;
    this.patternSize = patternSize;
  }
}

module.exports = SearchResult;
