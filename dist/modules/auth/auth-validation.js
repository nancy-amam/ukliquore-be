"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginValidation = exports.SignupValidation = void 0;
const joi_1 = __importDefault(require("joi"));
// Validation schema for user signup
exports.SignupValidation = joi_1.default.object({
    name: joi_1.default.string().min(3).required(), // Name must be at least 3 characters long
    address: joi_1.default.string().min(5).required(), // Address must be at least 5 characters long
    email: joi_1.default.string().email().required(), // Valid email format is required
    password: joi_1.default.string()
        .pattern(new RegExp('(?=.*[a-z])')) // At least one lowercase letter
        .pattern(new RegExp('(?=.*[A-Z])')) // At least one uppercase letter
        .pattern(new RegExp('(?=.*[!@#$%^&*])')) // At least one special character
        .min(8) // Minimum length of 8 characters
        .required(), // Password is required
});
// Validation schema for user login
exports.LoginValidation = joi_1.default.object({
    email: joi_1.default.string().email().required(),
    password: joi_1.default.string()
        .pattern(new RegExp('(?=.*[a-z])'))
        .pattern(new RegExp('(?=.*[A-Z])'))
        .pattern(new RegExp('(?=.*[!@#$%^&*])'))
        .min(8)
        .required()
});
