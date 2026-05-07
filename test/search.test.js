const assert = require('assert');
const NaiveSearch = require('../src/strategies/NaiveSearch');
const RabinKarpSearch = require('../src/strategies/RabinKarpSearch');
const KMPSearch = require('../src/strategies/KMPSearch');
const BoyerMooreSearch = require('../src/strategies/BoyerMooreSearch');

const strategies = [
  ['Naive', new NaiveSearch()],
  ['Rabin-Karp', new RabinKarpSearch()],
  ['KMP', new KMPSearch()],
  ['Boyer-Moore', new BoyerMooreSearch()]
];

const cases = [
  { text: 'banana bandana banana', pattern: 'ana', expected: [1, 3, 11, 16, 18] },
  { text: 'aaaaa', pattern: 'aa', expected: [0, 1, 2, 3] },
  { text: 'algoritmos avançados', pattern: 'busca', expected: [] },
  { text: 'abc abc abc', pattern: 'abc', expected: [0, 4, 8] }
];

for (const [name, strategy] of strategies) {
  for (const testCase of cases) {
    const result = strategy.search(testCase.text, testCase.pattern);
    assert.deepStrictEqual(
      result.positions,
      testCase.expected,
      `${name} falhou para padrão "${testCase.pattern}"`
    );
    assert.strictEqual(result.occurrences, testCase.expected.length);
    assert.strictEqual(result.found, testCase.expected.length > 0);
  }
}

// Testes para case-insensitive (normalização com toLowerCase)
console.log('\n--- Testes Case-Insensitive ---');

const caseInsensitiveCases = [
  {
    text: 'Esta Palavra aparece como palavra e também como PALAVRA.',
    pattern: 'palavra',
    expectedNormalized: [5, 29, 44], // posições no texto normalizado
    description: 'buscar "palavra" deve encontrar "Palavra", "palavra" e "PALAVRA"'
  },
  {
    text: 'BANANA BANDANA banana',
    pattern: 'banana',
    expectedNormalized: [0, 7, 14],
    description: 'buscar "banana" em diferentes casos'
  },
  {
    text: 'ABC abc Abc aBc',
    pattern: 'abc',
    expectedNormalized: [0, 4, 8, 12],
    description: 'buscar "abc" em múltiplas variações'
  }
];

for (const [name, strategy] of strategies) {
  for (const testCase of caseInsensitiveCases) {
    // Normalizar texto e padrão com toLowerCase, assim como faz o server.js
    const normalizedText = testCase.text.toLowerCase();
    const normalizedPattern = testCase.pattern.toLowerCase();
    
    const result = strategy.search(normalizedText, normalizedPattern);
    
    assert.deepStrictEqual(
      result.positions,
      testCase.expectedNormalized,
      `${name} falhou: ${testCase.description} (padrão "${testCase.pattern}" em "${testCase.text}")`
    );
    assert.strictEqual(
      result.occurrences,
      testCase.expectedNormalized.length,
      `${name} contagem incorreta: ${testCase.description}`
    );
    assert.strictEqual(
      result.found,
      testCase.expectedNormalized.length > 0,
      `${name} found incorreto: ${testCase.description}`
    );
  }
}

console.log('Todos os testes passaram com sucesso.');
