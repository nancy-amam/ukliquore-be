import { Request, Response } from "express";
import Order from "../../models/order-model";
import Product from "../../models/product-model";
import { OrderValidation, UpdateOrderValidation } from "./order-validation";
import response, {
  createdResponse,
  errorResponse,
  badReqResponse,
  notFoundResponse,
  devResponse,
} from "../../utils/response-util";
import Paystack from "../../services/paystack-service";
import OrderModel from "../../models/order-model";

// Create an Order
export const createOrder = async (req: Request, res: Response): Promise<any> => {
  // const { error } = OrderValidation.validate(req.body);
  // if (error) return badReqResponse(res, error.details[0].message);

  const { cartItems, amount, email, firstName, lastName, address, phone } = req.body;

  try {
    for (const item of cartItems) {
      const product = await Product.findById(item.id);
      if (!product) return notFoundResponse(res, `Product not found: ${item.id}`);
      if (product.quantity < item.quantity) return badReqResponse(res, `Not enough stock for product: ${item.id}`);
    }

    const paystackService = new Paystack();
    const { payment_link, reference } = await paystackService.initiateTransaction(email, amount);

    const order = new OrderModel({
      amount,
      reference,
      cartItems,
      quantity: cartItems.length,
      email,
      firstName,
      lastName,
      address,
      phone,
    });
    await order.save();

    for (const item of cartItems) {
      const product = await Product.findById(item.id);
      if (product) {
        product.quantity -= item.quantity;
        await product.save();
      }
    }

    return createdResponse(res, "Order created", { payment_link });
  } catch (error) {
    console.error(error);
    return errorResponse(res);
  }
};

// Get all Orders with Full Pagination
export const getOrders = async (req: Request, res: Response): Promise<any> => {
  const page = parseInt(req.query.page as string) || 1; // Default to page 1
  const limit = parseInt(req.query.limit as string) || 10; // Default 10 per page
  const skip = (page - 1) * limit; // Calculate offset

  try {
    const totalOrders = await Order.countDocuments(); // Get total number of orders
    const orders = await Order.find().skip(skip).limit(limit);

    return devResponse(res, {
      orders,
      totalOrders,
      currentPage: page,
      totalPages: Math.ceil(totalOrders / limit),
    });
  } catch (error) {
    console.error(error);
    return errorResponse(res);
  }
};

// Get a single Order by ID
export const getOrderById = async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;

  try {
    const order = await Order.findById(id).lean();
    if (!order) return notFoundResponse(res, "Order not found");

    return devResponse(res, order);
  } catch (error) {
    console.error(error);
    return errorResponse(res);
  }
};

export const paystackCallback = async (req: Request, res: Response): Promise<any> => {
  try {
    const { reference } = req.params;
    const paystackService = new Paystack();

    const confirmed = paystackService.paystackCallback(reference);
    if (!confirmed) return badReqResponse(res, "Payment not confirmed");
    return response(res, 200);
  } catch (error) {
    console.error(error);
    return errorResponse(res);
  }
};

// Update an Order
// Controller to mark an order as delivered
export const markOrderAsDelivered = async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  try {
    const order = await Order.findById(id);
    if (!order) return notFoundResponse(res, "Order not found");

    order.delivered = true; // Mark the order as delivered
    await order.save();

    return response(res, 200, { message: "Order marked as delivered", order });
  } catch (error) {
    console.error("Error updating order:", error);
    return errorResponse(res);
  }
};

// Controller to delete an order
export const deleteOrder = async (req: Request, res: Response): Promise<any> => {
  const { id } = req.params;
  try {
    const order = await Order.findByIdAndDelete(id);
    if (!order) return notFoundResponse(res, "Order not found");

    return devResponse(res, { message: "Order deleted successfully" });
  } catch (error) {
    console.error("Error deleting order:", error);
    return errorResponse(res);
  }
};
