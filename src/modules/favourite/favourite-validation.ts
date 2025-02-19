import Joi from "joi";

export const favouriteValidation = Joi.object({
    productId: Joi.string()
      .pattern(new RegExp("^[a-fA-F0-9]{24}$")) // Ensures it's a valid MongoDB ObjectId
      .required(),
  
    userId: Joi.string()
      .pattern(new RegExp("^[a-fA-F0-9]{24}$")) // Ensures it's a valid MongoDB ObjectId
      .required(),
  });
  