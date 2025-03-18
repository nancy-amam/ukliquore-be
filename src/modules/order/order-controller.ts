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

  const { cartItems, amount, email } = req.body;

  try {
    for (const item of cartItems) {
      const product = await Product.findById(item.id);
      if (!product) return notFoundResponse(res, `Product not found: ${item.id}`);
      if (product.quantity < item.quantity) return badReqResponse(res, `Not enough stock for product: ${item.id}`);
    }

    const paystackService = new Paystack();
    const { payment_link, reference } = await paystackService.initiateTransaction(email, amount);

    const order = new OrderModel({ amount, reference, cartItems, quantity: cartItems.length });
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
    const orders = await Order.find().populate("productId").skip(skip).limit(limit);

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
    const order = await Order.findById(id).populate("productId");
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
// export const updateOrder = async (req: Request, res: Response): Promise<any> => {
//   const { id } = req.params;
//   const { error } = UpdateOrderValidation.validate(req.body);
//   if (error) return badReqResponse(res, error.details[0].message);

//   try {
//     const order = await Order.findById(id).populate("productId");
//     if (!order) return notFoundResponse(res, "Order not found");

//     const { quantity, delivered, paid } = req.body;

//     if (quantity !== undefined) {
//       const product = await Product.findById(order.productId);
//       if (product) {
//         const stockDifference = quantity - order.quantity;
//         product.quantity -= stockDifference;
//         await product.save();
//       }
//       order.quantity = quantity;
//     }

//     if (delivered !== undefined) order.delivered = delivered;
//     if (paid !== undefined) order.paid = paid;

//     await order.save();
//     return devResponse(res, { message: "Order updated", order });
//   } catch (error) {
//     console.error(error);
//     return errorResponse(res);
//   }
// };

// Delete an Order
// export const deleteOrder = async (req: Request, res: Response): Promise<any> => {
//   const { id } = req.params;

//   try {
//     const order = await Order.findById(id).populate("productId");
//     if (!order) return notFoundResponse(res, "Order not found");

//     const product = await Product.findById(order.productId);
//     if (product) {
//       product.quantity += order.quantity;
//       await product.save();
//     }

//     await Order.findByIdAndDelete(id);
//     return devResponse(res, { message: "Order deleted" });
//   } catch (error) {
//     console.error(error);
//     return errorResponse(res);
//   }
// };
