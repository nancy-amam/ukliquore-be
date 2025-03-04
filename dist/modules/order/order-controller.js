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
exports.deleteOrder = exports.updateOrder = exports.getOrderById = exports.getOrders = exports.createOrder = void 0;
const order_model_1 = __importDefault(require("../../models/order-model"));
const product_model_1 = __importDefault(require("../../models/product-model"));
const order_validation_1 = require("./order-validation");
const response_util_1 = require("../../utils/response-util");
// Create an Order
const createOrder = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { error } = order_validation_1.OrderValidation.validate(req.body);
    if (error)
        return (0, response_util_1.badReqResponse)(res, error.details[0].message);
    const { productId, quantity } = req.body;
    try {
        const product = yield product_model_1.default.findById(productId);
        if (!product)
            return (0, response_util_1.notFoundResponse)(res, "Product not found");
        if (product.quantity < quantity)
            return (0, response_util_1.badReqResponse)(res, "Not enough stock available");
        const order = new order_model_1.default({ productId, quantity });
        yield order.save();
        product.quantity -= quantity;
        yield product.save();
        return (0, response_util_1.createdResponse)(res, "Order created", order);
    }
    catch (error) {
        console.error(error);
        return (0, response_util_1.errorResponse)(res);
    }
});
exports.createOrder = createOrder;
// Get all Orders with Full Pagination
const getOrders = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const page = parseInt(req.query.page) || 1; // Default to page 1
    const limit = parseInt(req.query.limit) || 10; // Default 10 per page
    const skip = (page - 1) * limit; // Calculate offset
    try {
        const totalOrders = yield order_model_1.default.countDocuments(); // Get total number of orders
        const orders = yield order_model_1.default.find()
            .populate("productId")
            .skip(skip)
            .limit(limit);
        return (0, response_util_1.devResponse)(res, {
            orders,
            totalOrders,
            currentPage: page,
            totalPages: Math.ceil(totalOrders / limit),
        });
    }
    catch (error) {
        console.error(error);
        return (0, response_util_1.errorResponse)(res);
    }
});
exports.getOrders = getOrders;
// Get a single Order by ID
const getOrderById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    try {
        const order = yield order_model_1.default.findById(id).populate("productId");
        if (!order)
            return (0, response_util_1.notFoundResponse)(res, "Order not found");
        return (0, response_util_1.devResponse)(res, order);
    }
    catch (error) {
        console.error(error);
        return (0, response_util_1.errorResponse)(res);
    }
});
exports.getOrderById = getOrderById;
// Update an Order
const updateOrder = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { error } = order_validation_1.UpdateOrderValidation.validate(req.body);
    if (error)
        return (0, response_util_1.badReqResponse)(res, error.details[0].message);
    try {
        const order = yield order_model_1.default.findById(id).populate("productId");
        if (!order)
            return (0, response_util_1.notFoundResponse)(res, "Order not found");
        const { quantity, delivered, paid } = req.body;
        if (quantity !== undefined) {
            const product = yield product_model_1.default.findById(order.productId);
            if (product) {
                const stockDifference = quantity - order.quantity;
                product.quantity -= stockDifference;
                yield product.save();
            }
            order.quantity = quantity;
        }
        if (delivered !== undefined)
            order.delivered = delivered;
        if (paid !== undefined)
            order.paid = paid;
        yield order.save();
        return (0, response_util_1.devResponse)(res, { message: "Order updated", order });
    }
    catch (error) {
        console.error(error);
        return (0, response_util_1.errorResponse)(res);
    }
});
exports.updateOrder = updateOrder;
// Delete an Order
const deleteOrder = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    try {
        const order = yield order_model_1.default.findById(id).populate("productId");
        if (!order)
            return (0, response_util_1.notFoundResponse)(res, "Order not found");
        const product = yield product_model_1.default.findById(order.productId);
        if (product) {
            product.quantity += order.quantity;
            yield product.save();
        }
        yield order_model_1.default.findByIdAndDelete(id);
        return (0, response_util_1.devResponse)(res, { message: "Order deleted" });
    }
    catch (error) {
        console.error(error);
        return (0, response_util_1.errorResponse)(res);
    }
});
exports.deleteOrder = deleteOrder;
