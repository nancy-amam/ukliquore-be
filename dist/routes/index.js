"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const not_found_1 = __importDefault(require("../middleware/not-found"));
const auth_route_1 = __importDefault(require("../modules/auth/auth-route"));
const order_route_1 = __importDefault(require("../modules/order/order-route"));
const product_route_1 = __importDefault(require("../modules/product/product-route"));
const favourite_route_1 = __importDefault(require("../modules/favourite/favourite-route"));
const router = (0, express_1.Router)();
router.use(auth_route_1.default);
router.use(order_route_1.default);
router.use(product_route_1.default);
router.use(favourite_route_1.default);
router.use(not_found_1.default);
exports.default = router;
