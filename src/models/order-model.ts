import mongoose, { Schema, Document } from "mongoose";

// Define the Order interface that extends Document
interface IOrder extends Document {
  productId: mongoose.Types.ObjectId; 
  quantity: number; 
  delivered: boolean; 
  paid: boolean; 
  createdAt?: Date; 
  updatedAt?: Date; 
}

// Create the Order schema
const OrderSchema: Schema = new Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product", // Assuming you have a Product model, adjust accordingly
      required: true, // The product must exist for the order
    },
    quantity: {
      type: Number,
      required: true,
      min: 1, // Ensures that at least 1 product is ordered
    },
    delivered: {
      type: Boolean,
      required: true,
      default: false, // By default, orders are not delivered
    },
    paid: {
      type: Boolean,
      required: true,
      default: false, // By default, orders are not paid
    },
  },
  {
    timestamps: true, // This will automatically add createdAt and updatedAt fields
  }
);


export default mongoose.model<IOrder>("Order", OrderSchema);
