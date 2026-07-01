const { getCurrentTimestamp } = require('../utils/timestamp');

/**
 * Ping controller
 * Returns service identification and timestamp
 */
function getPing(req, res) {
  try {
    const response = {
      message: 'pong',
      service: 'ping-check-v1',
      timestamp: getCurrentTimestamp()
    };
    
    res.status(200).json(response);
  } catch (error) {
    console.error('Error in ping controller:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to process ping request' 
    });
  }
}

module.exports = {
  getPing
};
