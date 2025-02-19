import Joi from "joi";

// Validation schema for user signup
export const SignupValidation = Joi.object({
  name: Joi.string().min(3).required(), // Name must be at least 3 characters long
  address: Joi.string().min(5).required(), // Address must be at least 5 characters long
  email: Joi.string().email().required(), // Valid email format is required
  password: Joi.string()
    .pattern(new RegExp('(?=.*[a-z])')) // At least one lowercase letter
    .pattern(new RegExp('(?=.*[A-Z])')) // At least one uppercase letter
    .pattern(new RegExp('(?=.*[!@#$%^&*])')) // At least one special character
    .min(8) // Minimum length of 8 characters
    .required(), // Password is required
});

// Validation schema for user login
export const LoginValidation = Joi.object({
    email: Joi.string().email().required(), 
    password: Joi.string()
      .pattern(new RegExp('(?=.*[a-z])')) 
      .pattern(new RegExp('(?=.*[A-Z])'))
      .pattern(new RegExp('(?=.*[!@#$%^&*])')) 
      .min(8) 
      .required()
  });

