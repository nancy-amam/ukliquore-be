import Joi from "joi";

export const productValidation = Joi.object({
    name: Joi.string().trim().required(),
    quantity: Joi.number().integer().min(0).required(),
    imageUrl: Joi.string().uri().required(),
    imageUrls: Joi.array().items(Joi.string().uri()).default([]),
    price: Joi.number().positive().required(),
    category: Joi.string().trim().required(),
    alcoholPercentage: Joi.number().min(0).max(100).required(),
  });
 
export const updateProductValidation = Joi.object({
  name: Joi.string().trim(),
  quantity: Joi.number().integer().min(0),
  imageUrl: Joi.string().uri(),
  imageUrls: Joi.array().items(Joi.string().uri()),
  price: Joi.number().positive(),
  category: Joi.string().trim(),
  alcoholPercentage: Joi.number().min(0).max(100),
}).min(1); // Ensures at least one field is provided for update
