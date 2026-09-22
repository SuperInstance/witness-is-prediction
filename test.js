const { witnessAsPrediction } = require('./index.js');
const obs = { id: 'obs_42', trust: 0.7 };
console.log(witnessAsPrediction(obs));
