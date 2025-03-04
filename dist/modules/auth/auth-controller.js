"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.signup = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const response_util_1 = require("../../utils/response-util");
const auth_validation_1 = require("./auth-validation");
const user_model_1 = __importDefault(require("../../models/user-model"));
const jwt_service_1 = __importDefault(require("../../services/jwt-service"));
const jwtService = new jwt_service_1.default();
const signup = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { error } = auth_validation_1.SignupValidation.validate(req.body);
    if (error)
        return (0, response_util_1.badReqResponse)(res, error.message);
    try {
        const { name, email, password, address } = req.body;
        const existingUser = yield user_model_1.default.findOne({ email });
        if (existingUser) {
            return (0, response_util_1.badReqResponse)(res, "Email already exists");
        }
        const hashedPassword = yield bcrypt_1.default.hash(password, 10);
        const newUser = new user_model_1.default({ name, email, password: hashedPassword, address });
        yield newUser.save();
        return (0, response_util_1.createdResponse)(res, "User created successfully", newUser);
    }
    catch (error) {
        console.error("Signup Error:", error);
        return (0, response_util_1.errorResponse)(res, "Internal Server Error");
    }
});
exports.signup = signup;
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { error } = auth_validation_1.LoginValidation.validate(req.body);
        if (error) {
            return (0, response_util_1.badReqResponse)(res, error.message);
        }
        const { email, password } = req.body;
        const user = yield user_model_1.default.findOne({ email }); // Explicitly type user
        if (!user) {
            return (0, response_util_1.notFoundResponse)(res, "User not found");
        }
        const isPasswordValid = yield bcrypt_1.default.compare(password, user.password);
        if (!isPasswordValid) {
            return (0, response_util_1.badReqResponse)(res, "Invalid email or password");
        }
        // Generate JWT tokens
        const accessToken = jwtService.createAccessToken({ uid: user.id, email: user.email });
        const refreshToken = jwtService.createRefreshToken({ uid: user.id, email: user.email });
        return (0, response_util_1.createdResponse)(res, "Login successful", { accessToken, refreshToken });
    }
    catch (error) {
        return (0, response_util_1.errorResponse)(res, "Internal Server Error");
    }
});
exports.login = login;
