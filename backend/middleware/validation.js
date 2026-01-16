/**
 * Input Validation Middleware
 * Ensures data integrity and security
 */

const Joi = require('joi');

const validateAuditInput = (req, res, next) => {
  const schema = Joi.object({
    passwordWordlist: Joi.array()
      .items(Joi.string().max(128))
      .min(1)
      .max(10000)
      .required(),
    usernames: Joi.array()
      .items(Joi.string().max(100))
      .max(100)
      .optional(),
    targetHash: Joi.string()
      .min(20)
      .max(500)
      .required(),
    hashType: Joi.string()
      .valid('bcrypt', 'md5')
      .default('bcrypt'),
    simulateMultipleUsers: Joi.boolean().default(false),
    delayPerAttempt: Joi.number()
      .min(0)
      .max(1000)
      .default(10) // milliseconds
  });

  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    return res.status(400).json({
      error: 'Validation failed',
      details: error.details.map(d => d.message)
    });
  }

  req.validatedData = value;
  next();
};

const validateFileUpload = (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({
      error: 'No file uploaded'
    });
  }

  if (!req.body.wordlist || !Array.isArray(JSON.parse(req.body.wordlist))) {
    return res.status(400).json({
      error: 'Wordlist required and must be valid JSON array'
    });
  }

  next();
};

module.exports = {
  validateAuditInput,
  validateFileUpload
};
