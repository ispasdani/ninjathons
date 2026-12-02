function naiveBayesPredict(logPriors, logLikelihoods, features) {
  let bestScore = null, best = 0;
  for (let c = 0; c < logPriors.length; c++) {
    let s = logPriors[c];
    for (const f of features) s += logLikelihoods[c][f];
    if (bestScore === null || s > bestScore || (s === bestScore && c < best)) {
      bestScore = s;
      best = c;
    }
  }
  return best;
}

