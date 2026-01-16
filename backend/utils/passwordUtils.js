/**
 * Password Utility Functions
 * Handles password hashing, comparison, and strength analysis
 */

const bcrypt = require('bcrypt');
const crypto = require('crypto');

// Session storage for active audits
const activeSessions = new Map();

/**
 * Hash a password using bcrypt
 * @param {string} password - Plain text password
 * @returns {Promise<string>} Hashed password
 */
const hashPassword = async (password) => {
  try {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  } catch (error) {
    throw new Error(`Hashing failed: ${error.message}`);
  }
};

/**
 * Compare plain password with hash
 * @param {string} plainPassword - Plain text password to test
 * @param {string} hash - Hash to compare against
 * @returns {Promise<boolean>} Whether passwords match
 */
const comparePassword = async (plainPassword, hash) => {
  try {
    return await bcrypt.compare(plainPassword, hash);
  } catch (error) {
    console.error('Comparison error:', error);
    return false;
  }
};

/**
 * Analyze password strength
 * @param {string} password - Password to analyze
 * @returns {object} Strength analysis
 */
const analyzePasswordStrength = (password) => {
  let score = 0;
  const feedback = [];

  // Length analysis
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;
  else feedback.push('Use at least 8 characters');

  // Character variety
  if (/[a-z]/.test(password)) score += 1;
  else feedback.push('Add lowercase letters');

  if (/[A-Z]/.test(password)) score += 1;
  else feedback.push('Add uppercase letters');

  if (/[0-9]/.test(password)) score += 1;
  else feedback.push('Add numbers');

  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) score += 1;
  else feedback.push('Add special characters');

  // Entropy calculation (simplified)
  const entropy = password.length * Math.log2(94); // 94 printable ASCII chars

  const strength = 
    score <= 2 ? 'Weak' :
    score <= 4 ? 'Fair' :
    score <= 6 ? 'Good' :
    'Excellent';

  return {
    score,
    strength,
    entropy: entropy.toFixed(2),
    feedback
  };
};

/**
 * Create an audit session
 * @param {string} sessionId - Unique session identifier
 * @param {object} config - Audit configuration
 * @returns {object} Session object
 */
const createAuditSession = (sessionId, config) => {
  const session = {
    sessionId,
    startTime: new Date(),
    endTime: null,
    config,
    attempts: [],
    results: {
      totalAttempts: 0,
      successfulGuesses: 0,
      failedAttempts: 0,
      cracked: false,
      crackTime: null,
      foundPassword: null,
      attemptTimeline: [],
      usernameStats: {}
    },
    isRunning: true,
    isStopped: false
  };

  activeSessions.set(sessionId, session);
  return session;
};

/**
 * Log attempt to session
 * @param {string} sessionId - Session identifier
 * @param {object} attempt - Attempt details
 */
const logAttempt = (sessionId, attempt) => {
  const session = activeSessions.get(sessionId);
  if (!session) throw new Error('Session not found');

  const attemptRecord = {
    timestamp: new Date(),
    ...attempt
  };

  session.attempts.push(attemptRecord);
  session.results.totalAttempts++;

  if (attempt.success) {
    session.results.successfulGuesses++;
  } else {
    session.results.failedAttempts++;
  }

  // Update username stats
  if (attempt.username) {
    if (!session.results.usernameStats[attempt.username]) {
      session.results.usernameStats[attempt.username] = {
        totalAttempts: 0,
        successful: 0
      };
    }
    session.results.usernameStats[attempt.username].totalAttempts++;
    if (attempt.success) {
      session.results.usernameStats[attempt.username].successful++;
    }
  }

  // Add to timeline
  session.results.attemptTimeline.push({
    time: attemptRecord.timestamp,
    success: attempt.success ? 1 : 0
  });
};

/**
 * Complete audit session
 * @param {string} sessionId - Session identifier
 * @param {boolean} cracked - Whether password was cracked
 * @param {string} foundPassword - Found password (if cracked)
 */
const completeAuditSession = (sessionId, cracked = false, foundPassword = null) => {
  const session = activeSessions.get(sessionId);
  if (!session) throw new Error('Session not found');

  session.endTime = new Date();
  session.isRunning = false;
  session.results.cracked = cracked;
  session.results.foundPassword = foundPassword;
  
  if (cracked) {
    session.results.crackTime = 
      (session.endTime - session.startTime) / 1000; // in seconds
  }

  return session.results;
};

/**
 * Get session data
 * @param {string} sessionId - Session identifier
 * @returns {object} Session object
 */
const getSession = (sessionId) => {
  return activeSessions.get(sessionId);
};

/**
 * Stop session prematurely
 * @param {string} sessionId - Session identifier
 */
const stopSession = (sessionId) => {
  const session = activeSessions.get(sessionId);
  if (!session) throw new Error('Session not found');

  session.isRunning = false;
  session.isStopped = true;
  session.endTime = new Date();

  return session.results;
};

/**
 * MD5 hash (for demonstration - not recommended for production)
 * @param {string} text - Text to hash
 * @returns {string} MD5 hash
 */
const md5Hash = (text) => {
  return crypto.createHash('md5').update(text).digest('hex');
};

module.exports = {
  hashPassword,
  comparePassword,
  analyzePasswordStrength,
  createAuditSession,
  logAttempt,
  completeAuditSession,
  getSession,
  stopSession,
  md5Hash,
  activeSessions
};
