import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables

cloudinary.config({
  cloudinary_url: process.env.CLOUDINARY_URL, // ✅ Use CLOUDINARY_URL directly
});

export default cloudinary;
