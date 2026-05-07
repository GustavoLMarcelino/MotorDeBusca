const NaiveSearch = require('./strategies/NaiveSearch');
const RabinKarpSearch = require('./strategies/RabinKarpSearch');
const KMPSearch = require('./strategies/KMPSearch');
const BoyerMooreSearch = require('./strategies/BoyerMooreSearch');

const strategies = {
  naive: new NaiveSearch(),
  rabinKarp: new RabinKarpSearch(),
  kmp: new KMPSearch(),
  boyerMoore: new BoyerMooreSearch()
};

function getStrategy(algorithm) {
  const strategy = strategies[algorithm];
  if (!strategy) {
    throw new Error(`Algoritmo inválido: ${algorithm}`);
  }
  return strategy;
}

function listAlgorithms() {
  return Object.keys(strategies);
}

module.exports = { getStrategy, listAlgorithms };
