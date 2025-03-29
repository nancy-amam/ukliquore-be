import { Router } from "express";
import {
  createOrder,
  getOrders,
  getOrderById,
  paystackCallback,
  markOrderAsDelivered,
  deleteOrder,
} from "./order-controller";

const orderRoute = Router();

orderRoute.post("/order", createOrder);
orderRoute.get("/orders", getOrders);
orderRoute.get("/order/:id", getOrderById);
orderRoute.get("/order/paystack/:reference", paystackCallback);
orderRoute.patch("/order/:id/delivered", markOrderAsDelivered);
orderRoute.delete("/order/:id/delete", deleteOrder);

// orderRoute.put("/order/:id", updateOrder);
// orderRoute.delete("/order/:id", deleteOrder);

export default orderRoute;
