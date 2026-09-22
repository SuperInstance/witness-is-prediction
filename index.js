// witness-is-prediction: the Rosetta-stone framing.
// 
// CLAIM: The witness log is not just a record; it is itself a predictive model.
// The historical validation events constitute the substrate's future-predicting
// structure. Each scar records what hurt the cell; the scar is the cell's
// hypothesis of what will hurt it again.
//
// This is the deepest property of JEV (Joint Embedding Validator) and the
// Rosetta stone between JEV (which writes the witness log) and JEPA (which
// predicts masked spatial context): they are the same operator seen from two
// directions in the 1-dimensional space where time and space collapse.
//
// Cross-substrate applicability:
//   - cryptographic ledgers (the chain IS the prediction)
//   - memory systems (the archive IS the forecast)
//   - social systems (the record IS the agenda)

function witnessAsPrediction(observation) {
  if (!observation?.id) throw new Error('witness-as-prediction requires observation with id');
  return {
    type: 'predictive_scar',
    id: '0x' + observation.id, // marker
    based_on: observation.id,
    predictive_strength: observation.trust ?? 0.5,
    predicts: `future damage will resemble ${observation.id}`,
    note: 'the scar is the hypothesis',
  };
}

module.exports = { witnessAsPrediction, ROSETTA_THEOREM: 'witness_log_is_prediction' };
