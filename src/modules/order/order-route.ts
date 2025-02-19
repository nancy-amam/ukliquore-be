import { Router } from "express";
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
} from "./order-controller";

const orderRoute = Router();

orderRoute.post("/order", createOrder);

orderRoute.get("/orders", getOrders);


orderRoute.get("/order/:id", getOrderById);


orderRoute.put("/order/:id", updateOrder);


orderRoute.delete("/order/:id", deleteOrder);

export default orderRoute;
