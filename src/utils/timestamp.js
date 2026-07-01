/**
 * Utility function to get current ISO timestamp
 * @returns {string} ISO 8601 formatted timestamp
 */
function getCurrentTimestamp() {
  return new Date().toISOString();
}

module.exports = {
  getCurrentTimestamp
};
