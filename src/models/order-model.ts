import mongoose, { Schema, Document, model } from "mongoose";

interface CartItem {
  id: string;
  description: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface IOrder extends Document {
  quantity: number;
  delivered: boolean;
  paid: boolean;
  amount: number;
  cartItems: CartItem[];
  reference: string;
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const CartItemSchema = new Schema<CartItem>({
  id: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  image: { type: String },
});

const OrderSchema: Schema = new Schema(
  {
    quantity: { type: Number, required: true, min: 1 },
    reference: { type: String, required: true },
    delivered: { type: Boolean, default: false },
    paid: { type: Boolean, default: false },
    amount: { type: Number, required: true },
    email: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    cartItems: { type: [CartItemSchema], required: true, default: [] },
  },
  { timestamps: true }
);

const OrderModel = model<IOrder>("Order", OrderSchema);
export default OrderModel;
