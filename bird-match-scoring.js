((root) => {
  function scoreBirdMatch(answers) {
    if (answers.length !== 8 || answers.some(a => !Number.isInteger(a) || a < 0 || a > 3)) throw new Error('Eight valid answers required');
    const weights = [-3,3,-1,1];
    return ['EI','SN','TF','JP'].map((pair,i) => {
      const first = weights[answers[i]], total = first + weights[answers[i+4]];
      return pair[(total || first) > 0 ? 1 : 0];
    }).join('');
  }
  if (typeof module === 'object' && module.exports) module.exports = scoreBirdMatch;
  else root.BirbestBirdMatchScore = scoreBirdMatch;
})(typeof window === 'object' ? window : globalThis);
