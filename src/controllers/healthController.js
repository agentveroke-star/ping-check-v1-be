/**
 * Health controller
 * Returns service health status
 */
function getHealth(req, res) {
  try {
    // In a production system, you might check:
    // - Database connectivity
    // - Memory usage
    // - Disk space
    // - External service dependencies
    
    const response = {
      status: 'ok'
    };
    
    res.status(200).json(response);
  } catch (error) {
    console.error('Error in health controller:', error);
    res.status(503).json({ 
      status: 'unavailable',
      error: 'Service cannot respond' 
    });
  }
}

module.exports = {
  getHealth
};
