/**
 * Report Controller
 * Generates downloadable reports in multiple formats
 */

const PDFDocument = require('pdfkit');
const { getSession } = require('../utils/passwordUtils');

/**
 * Generate PDF Report
 * POST /api/report/generate-pdf
 */
const generatePDFReport = async (req, res) => {
  try {
    const { sessionId, auditData } = req.body;

    if (!auditData) {
      return res.status(400).json({ error: 'Audit data required' });
    }

    // Create PDF
    const doc = new PDFDocument({ margin: 40 });
    const filename = `password-audit-report-${new Date().getTime()}.pdf`;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=${filename}`);

    doc.pipe(res);

    // Title
    doc.fontSize(24).font('Helvetica-Bold').text('🔐 Password Audit Report', { align: 'center' });
    doc.moveDown();

    // Disclaimer
    doc.fontSize(10).font('Helvetica-Bold').fillColor('red')
      .text('⚠️  EDUCATIONAL USE ONLY - AUTHORIZED TESTING ONLY', { align: 'center' });
    doc.moveDown();

    // Report info
    doc.fontSize(12).font('Helvetica-Bold').fillColor('black').text('Report Information');
    doc.fontSize(10).font('Helvetica').text(`Generated: ${new Date().toISOString()}`);
    doc.text(`Session ID: ${sessionId}`);
    doc.moveDown();

    // Executive Summary
    doc.fontSize(12).font('Helvetica-Bold').text('Executive Summary');
    const results = auditData.results || {};
    doc.fontSize(10).font('Helvetica')
      .text(`Status: ${results.cracked ? 'PASSWORD CRACKED ⚠️' : 'Not Cracked ✓'}`)
      .text(`Total Attempts: ${results.totalAttempts || 0}`)
      .text(`Successful Guesses: ${results.successfulGuesses || 0}`)
      .text(`Failed Attempts: ${results.failedAttempts || 0}`)
      .text(`Duration: ${auditData.duration || 'N/A'}`);

    if (results.cracked) {
      doc.fillColor('red').text(`Found Password: ${results.foundPassword || 'N/A'}`);
    }
    doc.moveDown();

    // Methodology
    doc.fontSize(12).font('Helvetica-Bold').text('Attack Methodology');
    doc.fontSize(10).font('Helvetica')
      .text(`• Wordlist-based brute force attack`)
      .text(`• Password hashing: ${auditData.config?.hashType || 'bcrypt'}`)
      .text(`• Usernames tested: ${auditData.config?.usernames?.length || 1}`)
      .text(`• Wordlist size: ${auditData.config?.passwordWordlist?.length || 0} passwords`);
    doc.moveDown();

    // Security Findings
    doc.fontSize(12).font('Helvetica-Bold').text('Security Findings');
    doc.fontSize(10).font('Helvetica')
      .text('• Use strong, unique passwords (minimum 12 characters)')
      .text('• Include uppercase, lowercase, numbers, and special characters')
      .text('• Avoid dictionary words and common password patterns')
      .text('• Implement account lockout after failed attempts')
      .text('• Use proper password hashing (bcrypt, Argon2)')
      .text('• Enable multi-factor authentication (MFA)');
    doc.moveDown();

    // Disclaimer footer
    doc.fontSize(9).font('Helvetica-Oblique').fillColor('gray')
      .text('This report was generated for educational purposes only. Password auditing should only be performed on authorized systems with explicit permission. Unauthorized access to computer systems is illegal.', { align: 'left' });

    doc.end();

  } catch (error) {
    console.error('PDF generation error:', error);
    res.status(500).json({
      error: 'PDF generation failed',
      details: error.message
    });
  }
};

/**
 * Generate HTML Report
 * POST /api/report/generate-html
 */
const generateHTMLReport = (req, res) => {
  try {
    const { sessionId, auditData } = req.body;

    if (!auditData) {
      return res.status(400).json({ error: 'Audit data required' });
    }

    const results = auditData.results || {};

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Password Audit Report</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Courier New', monospace;
            background: #0a0e27;
            color: #00ff00;
            padding: 40px;
            line-height: 1.6;
        }
        .container { max-width: 1200px; margin: 0 auto; background: #1a1f3a; padding: 30px; border-radius: 8px; border: 2px solid #00ff00; }
        h1 { color: #00ffff; margin-bottom: 20px; text-align: center; }
        h2 { color: #00ff00; margin-top: 30px; margin-bottom: 15px; border-bottom: 2px solid #00ff00; padding-bottom: 10px; }
        .disclaimer { background: #330000; padding: 15px; margin-bottom: 20px; border-left: 4px solid #ff0000; color: #ff0000; }
        .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin: 20px 0; }
        .stat-card { background: #0a0e27; padding: 20px; border: 1px solid #00ff00; border-radius: 4px; }
        .stat-value { font-size: 24px; font-weight: bold; color: #00ffff; }
        .stat-label { color: #00ff00; font-size: 12px; margin-top: 5px; }
        .success { color: #00ff00; }
        .failure { color: #ff0000; }
        .neutral { color: #00ffff; }
        .findings { background: #0a0e27; padding: 15px; border-left: 3px solid #ffff00; margin: 15px 0; }
        .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #00ff00; font-size: 12px; color: #00ff00; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🔐 PASSWORD AUDIT REPORT</h1>
        
        <div class="disclaimer">
            ⚠️ <strong>DISCLAIMER:</strong> This report is for educational purposes only. Password auditing must be performed only on authorized systems with explicit written permission. Unauthorized access is illegal.
        </div>

        <h2>📊 Summary</h2>
        <div class="stats">
            <div class="stat-card">
                <div class="stat-label">Status</div>
                <div class="stat-value ${results.cracked ? 'failure' : 'success'}">
                    ${results.cracked ? '❌ CRACKED' : '✓ SECURE'}
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Total Attempts</div>
                <div class="stat-value neutral">${results.totalAttempts || 0}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Success Rate</div>
                <div class="stat-value neutral">
                    ${((results.successfulGuesses / Math.max(results.totalAttempts, 1)) * 100).toFixed(2)}%
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Duration</div>
                <div class="stat-value neutral">${auditData.duration || 'N/A'}</div>
            </div>
        </div>

        ${results.cracked ? `<div class="stat-card" style="border-color: #ff0000; background: #330000;">
            <div class="stat-label">CRACKED PASSWORD</div>
            <div class="stat-value failure">${results.foundPassword || 'N/A'}</div>
        </div>` : ''}

        <h2>🔍 Attack Details</h2>
        <div style="background: #0a0e27; padding: 15px; border: 1px solid #00ff00; margin: 15px 0;">
            <p><strong>Hash Type:</strong> ${auditData.config?.hashType || 'bcrypt'}</p>
            <p><strong>Usernames Tested:</strong> ${auditData.config?.usernames?.length || 1}</p>
            <p><strong>Wordlist Size:</strong> ${auditData.config?.passwordWordlist?.length || 0} passwords</p>
            <p><strong>Successful Guesses:</strong> ${results.successfulGuesses || 0}</p>
            <p><strong>Failed Attempts:</strong> ${results.failedAttempts || 0}</p>
        </div>

        <h2>⚡ Security Recommendations</h2>
        <div class="findings">
            ✓ Use strong, unique passwords (minimum 12 characters)<br>
            ✓ Include uppercase, lowercase, numbers, and special characters<br>
            ✓ Avoid dictionary words and common password patterns<br>
            ✓ Implement account lockout after failed login attempts<br>
            ✓ Use proper password hashing algorithms (bcrypt, Argon2)<br>
            ✓ Enable multi-factor authentication (MFA) on all accounts
        </div>

        <div class="footer">
            <p>Report Generated: ${new Date().toISOString()}</p>
            <p>Session ID: ${sessionId}</p>
            <p>⚠️ This is an educational tool. Unauthorized testing is illegal.</p>
        </div>
    </div>
</body>
</html>
    `;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename=password-audit-report-${new Date().getTime()}.html`);
    res.send(html);

  } catch (error) {
    console.error('HTML generation error:', error);
    res.status(500).json({
      error: 'HTML generation failed',
      details: error.message
    });
  }
};

/**
 * Generate JSON Report
 * POST /api/report/generate-json
 */
const generateJSONReport = (req, res) => {
  try {
    const { sessionId, auditData } = req.body;

    if (!auditData) {
      return res.status(400).json({ error: 'Audit data required' });
    }

    const report = {
      metadata: {
        version: '1.0',
        generated: new Date().toISOString(),
        sessionId,
        disclaimer: 'Educational use only. Authorized testing only.'
      },
      configuration: auditData.config || {},
      results: auditData.results || {},
      duration: auditData.duration,
      recommendations: [
        'Use strong, unique passwords (minimum 12 characters)',
        'Include uppercase, lowercase, numbers, and special characters',
        'Avoid dictionary words and common password patterns',
        'Implement account lockout after failed attempts',
        'Use proper password hashing (bcrypt, Argon2)',
        'Enable multi-factor authentication (MFA)'
      ]
    };

    const filename = `password-audit-report-${new Date().getTime()}.json`;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename=${filename}`);
    res.json(report);

  } catch (error) {
    console.error('JSON generation error:', error);
    res.status(500).json({
      error: 'JSON generation failed',
      details: error.message
    });
  }
};

module.exports = {
  generatePDFReport,
  generateHTMLReport,
  generateJSONReport
};
