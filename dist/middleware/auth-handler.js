"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jwt_service_1 = __importDefault(require("../services/jwt-service"));
const response_util_1 = __importDefault(require("../utils/response-util"));
const authHandler = (req, res, next) => {
    try {
        const authHeader = req.headers["authorization"];
        if (!authHeader) {
            (0, response_util_1.default)(res, 401, "Access token is missing");
            return;
        }
        if (!authHeader.startsWith("Bearer ")) {
            (0, response_util_1.default)(res, 401, "Authorization header must be in the format: Bearer <token>");
            return;
        }
        const token = authHeader.split(" ")[1];
        if (!token) {
            (0, response_util_1.default)(res, 401, "Invalid token format");
            return;
        }
        // Create an instance of JWTService
        const jwtService = new jwt_service_1.default();
        // Verify the token
        const decode = jwtService.verifyAccessToken(token);
        if (!decode) {
            (0, response_util_1.default)(res, 401, "Invalid access token or expired");
            return;
        }
        // Store the decoded JWT in req.user
        req.user = decode;
        next();
    }
    catch (error) {
        (0, response_util_1.default)(res, 401, "JWT token Invalid");
    }
};
exports.default = authHandler;
