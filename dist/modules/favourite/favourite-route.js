"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const favourite_controller_1 = require("./favourite-controller");
const auth_handler_1 = __importDefault(require("../../middleware/auth-handler"));
const favouriteRoute = (0, express_1.Router)();
// POST /favourite/:type/:productId
favouriteRoute.post("/favourite/:type/:productId", auth_handler_1.default, favourite_controller_1.handleFavourite);
exports.default = favouriteRoute;
