import { Request, Response } from "express";
import Order from "../../models/order-model";
import Product from "../../models/product-model";
import { OrderValidation, UpdateOrderValidation } from "./order-validation";
import {
  createdResponse,
  errorResponse,
  badReqResponse,
  notFoundResponse,
  devResponse,
} from "../../utils/response-util";

// Create an Order
export const createOrder = async (req: Request, res: Response): Promise<any> => {
  const { error } = OrderValidation.validate(req.body);
  if (error) return badReqResponse(res, error.details[0].message);

  const { productId, quantity, delivered, paid } = req.body;

  try {
    const product = await Product.findById(productId);
    if (!product) return notFoundResponse(res, "Product not found");

    if (product.quantity < quantity) return badReqResponse(res, "Not enough stock available");

    const order = new Order({ productId, quantity, delivered, paid });
    await order.save();

    product.quantity -= quantity;
    await product.save();

    return createdResponse(res, "Order created", order);
  } catch (error) {
    console.error(error);
    return errorResponse(res);
  }
};

// Get all Orders (Paginated, 10 per page)
export const getOrders = async (req: Request, res: Response): Promise<any> => {
  const limit = parseInt(req.query.limit as string) || 10;
  const offset = parseInt(req.query.offset as string) || 0;

  try {
    const orders = await Order.find().populate("productId").skip(offset).limit(limit);
    return devResponse(res, { orders, count: orders.length });
  } catch (error) {
    console.error(error);
    return errorResponse(res);
  }
};

// Get a single Order by ID
export const getOrderById = async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;

  try {
    const order = await Order.findById(id).populate("productId");
    if (!order) return notFoundResponse(res, "Order not found");

    return devResponse(res, order);
  } catch (error) {
    console.error(error);
    return errorResponse(res);
  }
};

// Update an Order
export const updateOrder = async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  const { error } = UpdateOrderValidation.validate(req.body);
  if (error) return badReqResponse(res, error.details[0].message);

  try {
    const order = await Order.findById(id).populate("productId");
    if (!order) return notFoundResponse(res, "Order not found");

    const { quantity, delivered, paid } = req.body;
    
    if (quantity !== undefined) {
      const product = await Product.findById(order.productId);
      if (product) {
        const stockDifference = quantity - order.quantity;
        product.quantity -= stockDifference;
        await product.save();
      }
      order.quantity = quantity;
    }

    if (delivered !== undefined) order.delivered = delivered;
    if (paid !== undefined) order.paid = paid;

    await order.save();
    return devResponse(res, { message: "Order updated", order });
  } catch (error) {
    console.error(error);
    return errorResponse(res);
  }
};

// Delete an Order
export const deleteOrder = async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;

  try {
    const order = await Order.findById(id).populate("productId");
    if (!order) return notFoundResponse(res, "Order not found");

    const product = await Product.findById(order.productId);
    if (product) {
      product.quantity += order.quantity;
      await product.save();
    }

    await Order.findByIdAndDelete(id);
    return devResponse(res, { message: "Order deleted" });
  } catch (error) {
    console.error(error);
    return errorResponse(res);
  }
};
