import Joi from "joi";

// Validation schema for Orders
export const OrderValidation = Joi.object({
  productId: Joi.string().required(), // Product ID must be a string and required
  quantity: Joi.number().integer().positive().min(1).required(), // Quantity must be a positive integer and at least 1
  delivered: Joi.boolean().default(false), // Delivered must be a boolean and required
  paid: Joi.boolean().default(false), // Paid must be a boolean and required
});

// Validation schema for updating an Order (allows partial updates)
export const UpdateOrderValidation = Joi.object({
  quantity: Joi.number().integer().positive().min(1), // Quantity must be a positive integer if provided
  delivered: Joi.boolean(), // Delivered must be a boolean if provided
  paid: Joi.boolean(), // Paid must be a boolean if provided
}).min(1); // Ensures at least one field is provided for an update