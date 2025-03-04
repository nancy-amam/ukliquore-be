"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const multer_config_1 = __importDefault(require("../../config/multer-config"));
const product_controller_1 = require("./product-controller");
const productRoute = (0, express_1.Router)();
productRoute.post("/product/create", multer_config_1.default.single("image"), product_controller_1.createProduct);
// GET /products with limit and offset for pagination
productRoute.get("/all/products", product_controller_1.getAllProducts);
// GET /product/:id to get a single product
productRoute.get("/product/:id", product_controller_1.getProductById);
// DELETE /product/:id to delete a product
productRoute.delete("/product/:id", product_controller_1.deleteProduct);
// PUT /product/:id to update a product
productRoute.put("/product/:id", product_controller_1.updateProduct);
exports.default = productRoute;
