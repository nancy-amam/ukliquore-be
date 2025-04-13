import mongoose, { Schema, Document, model } from "mongoose";

interface IProduct extends Document {
  name: string;
  quantity: number;
  imageUrl: string;
  imageUrls: string[];
  price: number;
  category: string;
  alcoholPercentage: number;
  deal: true;
  dealName: string;
  discount: number;
  createdAt?: Date;
  updatedAt?: Date;
}

const ProductSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
      default: 0,
    },
    deal: {
      type: Boolean,
      default: false,
    },
    dealName: {
      type: String,
      default: "",
    },
    discount: {
      type: Number,
      default: 0,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    imageUrls: {
      type: [String], // Array of image URLs
      default: [],
    },
    price: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    alcoholPercentage: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default model<IProduct>("Product", ProductSchema);
