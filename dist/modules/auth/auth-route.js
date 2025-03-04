"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("./auth-controller");
const authRoute = (0, express_1.Router)();
authRoute.post("/create-user", auth_controller_1.signup);
authRoute.post("/login-user", auth_controller_1.login);
exports.default = authRoute;
