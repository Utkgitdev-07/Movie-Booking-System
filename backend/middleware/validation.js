const Joi = require('joi');

// User validation schemas
const userRegistrationSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  phone: Joi.string().pattern(/^[0-9]{10}$/).optional()
});

const userLoginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

// Cinema validation schemas
const cinemaSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  location: Joi.string().min(5).max(200).required(),
  city: Joi.string().min(2).max(50).required()
});

// Movie validation schemas
const movieSchema = Joi.object({
  title: Joi.string().min(2).max(200).required(),
  description: Joi.string().max(1000).optional(),
  duration: Joi.number().integer().min(1).max(300).required(),
  genre: Joi.string().max(100).optional(),
  language: Joi.string().max(50).optional(),
  rating: Joi.number().min(0).max(10).optional(),
  poster_url: Joi.string().uri().optional(),
  release_date: Joi.date().optional()
});

// Show validation schemas
const showSchema = Joi.object({
  movie_id: Joi.number().integer().positive().required(),
  screen_id: Joi.number().integer().positive().required(),
  show_date: Joi.date().min('now').required(),
  show_time: Joi.string().pattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).required(),
  price: Joi.number().positive().required()
});

// Booking validation schemas
const bookingSchema = Joi.object({
  show_id: Joi.number().integer().positive().required(),
  seats: Joi.array().items(
    Joi.object({
      row: Joi.number().integer().min(1).max(20).required(),
      col: Joi.number().integer().min(1).max(20).required()
    })
  ).min(1).max(6).required(),
  total_amount: Joi.number().positive().required()
});

// Validation middleware factory
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { 
      abortEarly: false,
      stripUnknown: true 
    });
    
    if (error) {
      const errorDetails = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errorDetails
      });
    }
    
    req.body = value;
    next();
  };
};

// Query parameter validation
const validateQuery = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.query, { 
      abortEarly: false,
      stripUnknown: true 
    });
    
    if (error) {
      const errorDetails = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Query validation error',
        errors: errorDetails
      });
    }
    
    req.query = value;
    next();
  };
};

module.exports = {
  validate,
  validateQuery,
  schemas: {
    userRegistration: userRegistrationSchema,
    userLogin: userLoginSchema,
    cinema: cinemaSchema,
    movie: movieSchema,
    show: showSchema,
    booking: bookingSchema
  }
};