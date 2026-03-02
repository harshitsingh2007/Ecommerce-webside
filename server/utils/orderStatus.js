const ALLOWED_TRANSITIONS = {
  pending: ['paid', 'cancelled'],
  paid: ['packed', 'refunded'],
  packed: ['shipped'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
  refunded: [],
};

function canTransitionOrder(fromStatus, toStatus) {
  const nextStates = ALLOWED_TRANSITIONS[fromStatus];
  return Array.isArray(nextStates) && nextStates.includes(toStatus);
}

module.exports = { ALLOWED_TRANSITIONS, canTransitionOrder };
