"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOrderValidation = exports.OrderValidation = void 0;
const joi_1 = __importDefault(require("joi"));
// Validation schema for Orders
exports.OrderValidation = joi_1.default.object({
    productId: joi_1.default.string().required(), // Product ID must be a string and required
    quantity: joi_1.default.number().integer().positive().min(1).required(), // Quantity must be a positive integer and at least 1
    delivered: joi_1.default.boolean().default(false), // Delivered must be a boolean and required
    paid: joi_1.default.boolean().default(false), // Paid must be a boolean and required
});
// Validation schema for updating an Order (allows partial updates)
exports.UpdateOrderValidation = joi_1.default.object({
    quantity: joi_1.default.number().integer().positive().min(1), // Quantity must be a positive integer if provided
    delivered: joi_1.default.boolean(), // Delivered must be a boolean if provided
    paid: joi_1.default.boolean(), // Paid must be a boolean if provided
}).min(1); // Ensures at least one field is provided for an update
