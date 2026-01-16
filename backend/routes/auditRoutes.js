/**
 * Audit Routes - Handles password auditing operations
 * Educational simulation of brute-force password attacks
 */

const express = require('express');
const router = express.Router();
const { validateAuditInput } = require('../middleware/validation');
const auditController = require('../controllers/auditController');

/**
 * POST /api/audit/simulate
 * Simulates brute-force password audit
 * Body:
 *   - passwordWordlist: array of passwords to test
 *   - usernames: array of usernames (optional)
 *   - targetHash: hashed password to attack
 *   - hashType: bcrypt|md5 (recommended: bcrypt)
 */
router.post('/simulate', validateAuditInput, auditController.simulateAudit);

/**
 * GET /api/audit/status/:sessionId
 * Retrieves real-time audit status
 */
router.get('/status/:sessionId', auditController.getAuditStatus);

/**
 * POST /api/audit/stop/:sessionId
 * Stops an ongoing audit
 */
router.post('/stop/:sessionId', auditController.stopAudit);

/**
 * GET /api/audit/results/:sessionId
 * Retrieves final audit results
 */
router.get('/results/:sessionId', auditController.getAuditResults);

module.exports = router;
