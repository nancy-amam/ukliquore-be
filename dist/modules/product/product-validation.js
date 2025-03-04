"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.productValidation = void 0;
const joi_1 = __importDefault(require("joi"));
exports.productValidation = joi_1.default.object({
    name: joi_1.default.string().trim().required(),
    quantity: joi_1.default.number().integer().min(0).required().messages({
        "number.base": `"quantity" must be a number`,
    }),
    price: joi_1.default.number().positive().required().messages({
        "number.base": `"price" must be a number`,
    }),
    category: joi_1.default.string().trim().required(),
    alcoholPercentage: joi_1.default.number().min(0).max(100).required().messages({
        "number.base": `"alcoholPercentage" must be a number`,
    }),
    imageUrl: joi_1.default.string().uri().required(),
}).options({ convert: true }); // This allows Joi to convert strings to numbers automatically
