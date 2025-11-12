const Joi = require("joi");

// Validation schemas
const registrationSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required().messages({
    "string.alphanum": "Username can only contain letters and numbers",
    "string.min": "Username must be at least 3 characters long",
    "string.max": "Username cannot exceed 30 characters",
    "any.required": "Username is required",
  }),
  email: Joi.string().email().required().messages({
    "string.email": "Please provide a valid email address",
    "any.required": "Email is required",
  }),
  password: Joi.string().min(6).required().messages({
    "string.min": "Password must be at least 6 characters long",
    "any.required": "Password is required",
  }),
  region: Joi.string()
    .valid(
      "North America",
      "Europe",
      "Asia",
      "South America",
      "Africa",
      "Oceania"
    )
    .required()
    .messages({
      "any.only": "Please select a valid region",
      "any.required": "Region is required",
    }),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "string.email": "Please provide a valid email address",
    "any.required": "Email is required",
  }),
  password: Joi.string().required().messages({
    "any.required": "Password is required",
  }),
});

const buildSchema = Joi.object({
  title: Joi.string().min(3).max(100).required().messages({
    "string.min": "Title must be at least 3 characters long",
    "string.max": "Title cannot exceed 100 characters",
    "any.required": "Title is required",
  }),
  description: Joi.string().min(10).max(1000).required().messages({
    "string.min": "Description must be at least 10 characters long",
    "string.max": "Description cannot exceed 1000 characters",
    "any.required": "Description is required",
  }),
  category: Joi.string()
    .valid(
      "speed",
      "mountain",
      "urban",
      "electric",
      "vintage",
      "custom",
      "racing",
      "touring"
    )
    .required()
    .messages({
      "any.only": "Please select a valid category",
      "any.required": "Category is required",
    }),
  tags: Joi.string().optional().allow(""),
  components: Joi.string().optional().allow(""),
  specifications: Joi.string().optional().allow(""),
  isPublic: Joi.boolean().optional(),
  challengeId: Joi.string().optional().allow(""),
  buildData: Joi.string().optional().allow(""),
  imageUrl: Joi.string().optional().allow(""),
});

const challengeSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  theme: Joi.string().min(3).max(50).required(),
  description: Joi.string().min(10).max(1000).required(),
  rules: Joi.string().min(10).max(2000).required(),
  startDate: Joi.date().min("now").required(),
  endDate: Joi.date().greater(Joi.ref("startDate")).required(),
  registrationDeadline: Joi.date().max(Joi.ref("endDate")).required(),
  category: Joi.string()
    .valid(
      "speed",
      "mountain",
      "urban",
      "electric",
      "vintage",
      "custom",
      "racing",
      "touring",
      "general"
    )
    .required(),
  difficulty: Joi.string()
    .valid("beginner", "intermediate", "advanced", "expert")
    .optional(),
  maxParticipants: Joi.number().min(1).optional().allow(null),
  entryFee: Joi.number().min(0).optional(),
});

// Validation middleware functions
const validateRegistration = (req, res, next) => {
  const { error } = registrationSchema.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Validation failed",
        details: error.details.map((detail) => ({
          field: detail.path[0],
          message: detail.message,
        })),
      },
    });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { error } = loginSchema.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Validation failed",
        details: error.details.map((detail) => ({
          field: detail.path[0],
          message: detail.message,
        })),
      },
    });
  }

  next();
};

const validateBuild = (req, res, next) => {
  const { error } = buildSchema.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Validation failed",
        details: error.details.map((detail) => ({
          field: detail.path[0],
          message: detail.message,
        })),
      },
    });
  }

  next();
};

const validateChallenge = (req, res, next) => {
  const { error } = challengeSchema.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Validation failed",
        details: error.details.map((detail) => ({
          field: detail.path[0],
          message: detail.message,
        })),
      },
    });
  }

  next();
};

module.exports = {
  validateRegistration,
  validateLogin,
  validateBuild,
  validateChallenge,
};
