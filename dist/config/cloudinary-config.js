"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cloudinary_1 = require("cloudinary");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config(); // Load environment variables
cloudinary_1.v2.config({
    cloudinary_url: process.env.CLOUDINARY_URL, // ✅ Use CLOUDINARY_URL directly
});
exports.default = cloudinary_1.v2;
