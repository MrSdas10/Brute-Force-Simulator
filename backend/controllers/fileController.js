/**
 * File Controller
 * Handles encrypted file audit operations in sandbox mode
 */

const crypto = require('crypto');
const { comparePassword } = require('../utils/passwordUtils');

// Store active file audits
const fileAudits = new Map();

/**
 * Upload and audit encrypted file
 * POST /api/file/upload-and-audit
 */
const uploadAndAudit = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const auditId = crypto.randomUUID();
    const wordlist = JSON.parse(req.body.wordlist || '[]');
    const timeout = parseInt(req.body.timeout) || 300; // 5 minutes default

    if (!Array.isArray(wordlist) || wordlist.length === 0) {
      return res.status(400).json({ error: 'Invalid wordlist' });
    }

    // Create audit record
    const audit = {
      auditId,
      filename: req.file.originalname,
      fileSize: req.file.size,
      fileHash: crypto.createHash('sha256')
        .update(req.file.buffer)
        .digest('hex'),
      startTime: new Date(),
      endTime: null,
      wordlist,
      timeout,
      attempts: 0,
      cracked: false,
      password: null,
      status: 'running'
    };

    fileAudits.set(auditId, audit);

    res.json({
      auditId,
      message: 'File audit started in sandbox mode',
      file: {
        name: req.file.originalname,
        size: req.file.size,
        hash: audit.fileHash
      }
    });

    // Run audit asynchronously
    runFileAuditAsync(auditId, req.file.buffer, wordlist, timeout);

  } catch (error) {
    console.error('File upload error:', error);
    res.status(500).json({
      error: 'File audit initialization failed',
      details: error.message
    });
  }
};

/**
 * Run file audit in background
 */
const runFileAuditAsync = async (auditId, fileBuffer, wordlist, timeout) => {
  try {
    const audit = fileAudits.get(auditId);
    const startTime = Date.now();

    for (const password of wordlist) {
      // Check timeout
      if (Date.now() - startTime > timeout * 1000) {
        audit.status = 'timeout';
        audit.endTime = new Date();
        break;
      }

      audit.attempts++;

      // Simulate password verification
      // In production, this would attempt to decrypt the actual file
      if (verifyFilePassword(fileBuffer, password)) {
        audit.cracked = true;
        audit.password = password;
        audit.status = 'cracked';
        audit.endTime = new Date();
        console.log(`✓ File cracked: ${auditId}`);
        break;
      }

      // Small delay to prevent CPU thrashing
      await new Promise(resolve => setTimeout(resolve, 50));
    }

    if (!audit.cracked && audit.status === 'running') {
      audit.status = 'completed';
      audit.endTime = new Date();
    }

  } catch (error) {
    console.error(`File audit error for ${auditId}:`, error);
    const audit = fileAudits.get(auditId);
    if (audit) {
      audit.status = 'error';
      audit.endTime = new Date();
    }
  }
};

/**
 * Verify file password (mock implementation)
 * In production, this would use actual file decryption libraries
 */
const verifyFilePassword = (fileBuffer, password) => {
  // Mock verification: hash first 16 bytes and compare
  // In production, use actual decryption attempts
  try {
    const fileSignature = fileBuffer.slice(0, 16).toString('hex');
    const passwordHash = crypto
      .createHash('sha256')
      .update(password)
      .digest('hex')
      .slice(0, 32);
    
    // Simulate password check with entropy reduction
    return fileSignature.includes(passwordHash.slice(0, 8));
  } catch {
    return false;
  }
};

/**
 * Verify single password
 * POST /api/file/verify-password
 */
const verifyPassword = async (req, res) => {
  try {
    const { fileHash, password } = req.body;

    if (!fileHash || !password) {
      return res.status(400).json({ 
        error: 'fileHash and password required' 
      });
    }

    // Mock verification
    const isValid = password.length > 0 && 
                    fileHash.length > 0 && 
                    Math.random() > 0.9; // 10% success rate for demo

    res.json({
      valid: isValid,
      attempt: {
        timestamp: new Date(),
        passwordLength: password.length
      }
    });

  } catch (error) {
    res.status(500).json({
      error: 'Verification failed',
      details: error.message
    });
  }
};

/**
 * Get file audit status
 * GET /api/file/audit-status/:auditId
 */
const getFileAuditStatus = (req, res) => {
  try {
    const { auditId } = req.params;
    const audit = fileAudits.get(auditId);

    if (!audit) {
      return res.status(404).json({ error: 'Audit not found' });
    }

    const elapsedSeconds = 
      ((audit.endTime || new Date()) - audit.startTime) / 1000;

    res.json({
      auditId,
      file: {
        name: audit.filename,
        hash: audit.fileHash
      },
      progress: {
        attempts: audit.attempts,
        totalWords: audit.wordlist.length,
        percentage: ((audit.attempts / audit.wordlist.length) * 100).toFixed(2),
        elapsedSeconds: elapsedSeconds.toFixed(2)
      },
      status: audit.status,
      results: audit.status !== 'running' ? {
        cracked: audit.cracked,
        password: audit.cracked ? audit.password : null,
        totalAttempts: audit.attempts,
        duration: `${elapsedSeconds.toFixed(2)}s`
      } : null
    });

  } catch (error) {
    res.status(500).json({
      error: 'Failed to get audit status',
      details: error.message
    });
  }
};

module.exports = {
  uploadAndAudit,
  verifyPassword,
  getFileAuditStatus
};
