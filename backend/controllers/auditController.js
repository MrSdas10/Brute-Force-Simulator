/**
 * Audit Controller
 * Handles password audit simulation logic
 */

const crypto = require('crypto');
const {
  comparePassword,
  analyzePasswordStrength,
  createAuditSession,
  logAttempt,
  completeAuditSession,
  getSession,
  stopSession,
  md5Hash
} = require('../utils/passwordUtils');

/**
 * Simulate brute-force audit
 * POST /api/audit/simulate
 */
const simulateAudit = async (req, res) => {
  try {
    const data = req.validatedData;
    const sessionId = crypto.randomUUID();

    // Create audit session
    const session = createAuditSession(sessionId, data);

    res.json({
      sessionId,
      message: 'Audit simulation started',
      estimatedDuration: `${(data.passwordWordlist.length * (data.delayPerAttempt || 10)) / 1000}s`
    });

    // Run audit asynchronously
    runAuditAsync(sessionId, data);

  } catch (error) {
    console.error('Audit simulation error:', error);
    res.status(500).json({
      error: 'Failed to start audit simulation',
      details: error.message
    });
  }
};

/**
 * Run audit asynchronously in background
 */
const runAuditAsync = async (sessionId, config) => {
  try {
    const session = getSession(sessionId);
    let cracked = false;
    let foundPassword = null;

    const usernames = config.usernames && config.usernames.length > 0 
      ? config.usernames 
      : ['admin'];

    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    for (const username of usernames) {
      if (!session.isRunning) break;

      for (const password of config.passwordWordlist) {
        if (!session.isRunning) break;

        try {
          // Simulate password comparison
          const match = await comparePassword(password, config.targetHash);

          logAttempt(sessionId, {
            username,
            password,
            success: match,
            strength: analyzePasswordStrength(password)
          });

          if (match) {
            cracked = true;
            foundPassword = password;
            break;
          }

          // Add delay to simulate real attempt timing
          if (config.delayPerAttempt > 0) {
            await delay(config.delayPerAttempt);
          }
        } catch (error) {
          console.error(`Attempt error: ${error.message}`);
        }
      }

      if (cracked) break;
    }

    // Complete session
    completeAuditSession(sessionId, cracked, foundPassword);
    console.log(`✓ Audit ${sessionId} completed - Cracked: ${cracked}`);

  } catch (error) {
    console.error(`Audit error for session ${sessionId}:`, error);
  }
};

/**
 * Get real-time audit status
 * GET /api/audit/status/:sessionId
 */
const getAuditStatus = (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = getSession(sessionId);

    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    const elapsedSeconds = 
      (session.endTime || new Date() - session.startTime) / 1000;

    res.json({
      sessionId,
      isRunning: session.isRunning,
      isStopped: session.isStopped,
      progress: {
        totalAttempts: session.results.totalAttempts,
        successfulGuesses: session.results.successfulGuesses,
        failedAttempts: session.results.failedAttempts,
        elapsedSeconds: elapsedSeconds.toFixed(2)
      },
      status: session.isRunning ? 'running' : 'completed',
      results: session.results
    });

  } catch (error) {
    res.status(500).json({
      error: 'Failed to get audit status',
      details: error.message
    });
  }
};

/**
 * Stop audit
 * POST /api/audit/stop/:sessionId
 */
const stopAudit = (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = getSession(sessionId);

    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    const results = stopSession(sessionId);

    res.json({
      message: 'Audit stopped',
      results
    });

  } catch (error) {
    res.status(500).json({
      error: 'Failed to stop audit',
      details: error.message
    });
  }
};

/**
 * Get audit results
 * GET /api/audit/results/:sessionId
 */
const getAuditResults = (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = getSession(sessionId);

    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    if (session.isRunning) {
      return res.status(400).json({ error: 'Audit still running' });
    }

    const elapsedSeconds = (session.endTime - session.startTime) / 1000;

    res.json({
      sessionId,
      configuration: session.config,
      duration: `${elapsedSeconds.toFixed(2)}s`,
      results: {
        cracked: session.results.cracked,
        foundPassword: session.results.cracked ? session.results.foundPassword : null,
        crackTime: session.results.crackTime,
        totalAttempts: session.results.totalAttempts,
        successfulGuesses: session.results.successfulGuesses,
        failedAttempts: session.results.failedAttempts,
        usernameStats: session.results.usernameStats,
        attemptTimeline: session.results.attemptTimeline
      },
      timestamp: {
        started: session.startTime,
        ended: session.endTime
      }
    });

  } catch (error) {
    res.status(500).json({
      error: 'Failed to get results',
      details: error.message
    });
  }
};

module.exports = {
  simulateAudit,
  getAuditStatus,
  stopAudit,
  getAuditResults
};
