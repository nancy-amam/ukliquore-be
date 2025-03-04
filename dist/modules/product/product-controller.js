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
exports.updateProduct = exports.deleteProduct = exports.getProductById = exports.getAllProducts = exports.createProduct = void 0;
const product_model_1 = __importDefault(require("../../models/product-model"));
const product_validation_1 = require("./product-validation");
const response_util_1 = require("../../utils/response-util");
// ✅ POST /products - Create a new product
const createProduct = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, price, quantity, category, alcoholPercentage } = req.body;
        console.log("Raw Request Body:", req.body);
        // Ensure image is uploaded
        if (!req.file)
            return (0, response_util_1.badReqResponse)(res, "Product image is required");
        // Check if product already exists (by name)
        const existingProduct = yield product_model_1.default.findOne({ name });
        if (existingProduct) {
            return (0, response_util_1.badReqResponse)(res, "Product with this name already exists");
        }
        // Convert numeric fields
        const validatedData = {
            name,
            price: Number(price),
            quantity: Number(quantity),
            category,
            alcoholPercentage: Number(alcoholPercentage),
            imageUrl: req.file.path, // Cloudinary image URL
        };
        // Validate Request Data
        const { error } = product_validation_1.productValidation.validate(validatedData);
        if (error)
            return (0, response_util_1.badReqResponse)(res, error.details[0].message);
        // Create new product
        const product = yield product_model_1.default.create(validatedData);
        return (0, response_util_1.createdResponse)(res, "Product created successfully", product);
    }
    catch (error) {
        console.error("Error creating product:", error);
        return (0, response_util_1.errorResponse)(res);
    }
});
exports.createProduct = createProduct;
const getAllProducts = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const page = parseInt(req.query.page) || 1; // Default to page 1
        const limit = parseInt(req.query.limit) || 10; // Default limit of 10
        const skip = (page - 1) * limit;
        // Fetch products with pagination
        const products = yield product_model_1.default.find().skip(skip).limit(limit);
        // Count total products
        const totalProducts = yield product_model_1.default.countDocuments();
        return (0, response_util_1.devResponse)(res, {
            message: "Products retrieved",
            products,
            pagination: {
                total: totalProducts,
                page,
                limit,
                totalPages: Math.ceil(totalProducts / limit),
            },
        });
    }
    catch (error) {
        console.error("Error fetching products:", error);
        return (0, response_util_1.errorResponse)(res);
    }
});
exports.getAllProducts = getAllProducts;
// ✅ GET /product/:id - Get a single product by ID
const getProductById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const product = yield product_model_1.default.findById(id);
        if (!product) {
            return (0, response_util_1.notFoundResponse)(res, "Product not found");
        }
        return (0, response_util_1.devResponse)(res, { message: "Product retrieved", product });
    }
    catch (error) {
        console.error("Error fetching product:", error);
        return (0, response_util_1.errorResponse)(res);
    }
});
exports.getProductById = getProductById;
// ✅ DELETE /product/:id - Delete a product
const deleteProduct = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const product = yield product_model_1.default.findByIdAndDelete(id);
        if (!product) {
            return (0, response_util_1.notFoundResponse)(res, "Product not found");
        }
        return (0, response_util_1.devResponse)(res, { message: "Product deleted successfully" });
    }
    catch (error) {
        console.error("Error deleting product:", error);
        return (0, response_util_1.errorResponse)(res);
    }
});
exports.deleteProduct = deleteProduct;
// ✅ PUT /product/:id - Update a product dynamically
const updateProduct = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        // Validate input data
        const { error } = product_validation_1.productValidation.validate(req.body, { allowUnknown: true });
        if (error) {
            return (0, response_util_1.badReqResponse)(res, error.message);
        }
        const updatedProduct = yield product_model_1.default.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedProduct) {
            return (0, response_util_1.notFoundResponse)(res, "Product not found");
        }
        return (0, response_util_1.devResponse)(res, { message: "Product updated successfully", updatedProduct });
    }
    catch (error) {
        console.error("Error updating product:", error);
        return (0, response_util_1.errorResponse)(res);
    }
});
exports.updateProduct = updateProduct;
