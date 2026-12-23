// Demo handover: records the reason and confirms. In production this is Bolna's built-in Transfer Call with a staffed number.
const REASONS = ['injury', 'dispute', 'failed_verification', 'system_failure', 'requested'];
export default (req, res) => {
  const reason = REASONS.includes(req.query.reason) ? req.query.reason : 'requested';
  console.log('handover', reason);
  res.status(200).json({ status: 'handed_over', reason, message: 'Now transferring your call to our next handover.' });
};
