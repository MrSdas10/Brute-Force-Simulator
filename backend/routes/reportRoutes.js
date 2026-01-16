/**
 * Report Routes - Generates downloadable reports
 */

const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

/**
 * POST /api/report/generate-pdf
 * Generates PDF report with charts and findings
 */
router.post('/generate-pdf', reportController.generatePDFReport);

/**
 * POST /api/report/generate-html
 * Generates HTML snapshot report
 */
router.post('/generate-html', reportController.generateHTMLReport);

/**
 * POST /api/report/generate-json
 * Generates JSON report
 */
router.post('/generate-json', reportController.generateJSONReport);

module.exports = router;
