import Joi from "joi";

export const productValidation = Joi.object({
  name: Joi.string().trim().required(),
  quantity: Joi.number().integer().min(0).required().messages({
    "number.base": `"quantity" must be a number`,
  }),
  price: Joi.number().positive().required().messages({
    "number.base": `"price" must be a number`,
  }),
  category: Joi.string().trim().required(),
  alcoholPercentage: Joi.number().min(0).max(100).required().messages({
    "number.base": `"alcoholPercentage" must be a number`,
  }),
  imageUrl: Joi.string().uri().required(), 
}).options({ convert: true }); // This allows Joi to convert strings to numbers automatically
