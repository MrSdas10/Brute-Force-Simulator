/**
 * File Routes - Handles file upload and password auditing
 * Sandbox mode for testing on user-provided encrypted files
 */

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fileController = require('../controllers/fileController');

// Configure multer for file uploads
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  // Only allow specific file types
  const allowedMimes = [
    'application/pdf',
    'application/zip',
    'application/x-zip-compressed',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain'
  ];
  
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Allowed: PDF, ZIP, DOCX, TXT'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

/**
 * POST /api/file/upload-and-audit
 * Uploads encrypted file and attempts password verification
 * Form data:
 *   - file: encrypted file
 *   - wordlist: password wordlist
 *   - timeout: max duration in seconds
 */
router.post(
  '/upload-and-audit',
  upload.single('file'),
  fileController.uploadAndAudit
);

/**
 * POST /api/file/verify-password
 * Verifies a single password against uploaded file
 * Body:
 *   - fileHash: hash of the file
 *   - password: password to test
 */
router.post('/verify-password', fileController.verifyPassword);

/**
 * GET /api/file/audit-status/:auditId
 * Gets real-time status of file audit
 */
router.get('/audit-status/:auditId', fileController.getFileAuditStatus);

module.exports = router;
