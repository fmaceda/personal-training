// GLOBAL CONSTANTS
const CLIENTS = new Map();
const CAPACITY = 5;
const REFILL_RATE = 5 / 60; // 5 token/minute (result in seconds)

function isAllowed(clientId) {
  let currentClient = CLIENTS.get(clientId);
  const currTime = Date.now();

  // Push the client to the CLIENTS list, in case it doesn't exist yet
  if (!currentClient) {
    CLIENTS.set(clientId, {
      currentTokens: CAPACITY,
      lastRefillTimestamp: currTime,
    });

    currentClient = CLIENTS.get(clientId);
  }

  const elapsed = (currTime - currentClient.lastRefillTimestamp) / 1000; // Get elapsed time in seconds
  const refillAmount = Math.floor(elapsed * REFILL_RATE);
  const newTokens = Math.min(
    CAPACITY,
    currentClient.currentTokens + refillAmount,
  );

  currentClient.currentTokens = newTokens;

  if (newTokens >= 1) {
    currentClient.currentTokens--;
    currentClient.lastRefillTimestamp = currTime;
    return true;
  }

  return false;
}

function getRetryAfterSeconds(clientId) {
  const currentClient = CLIENTS.get(clientId);
  const currTime = Date.now();

  // Push the client to the CLIENTS list, in case it doesn't exist yet
  if (!currentClient) {
    CLIENTS.set(clientId, {
      currentTokens: CAPACITY,
      lastRefillTimestamp: currTime,
    });

    return 0;
  }

  const tokensNeeded = 1 - currentClient.currentTokens; // usually 1 - 0 = 1
  const secondsNeeded = tokensNeeded / REFILL_RATE; // total seconds from the anchor to earn that many
  const elapsed = (currTime - currentClient.lastRefillTimestamp) / 1000; // already elapsed since anchor
  const retryAfterSeconds = Math.max(0, Math.ceil(secondsNeeded - elapsed));

  return retryAfterSeconds;
}

export { isAllowed, getRetryAfterSeconds };