import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";
import dotenv from "dotenv";

dotenv.config();

// Configure Cloudinary Storage
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "products", // Folder name in Cloudinary
    format: async () => "png", // Ensure file format
    transformation: [{ width: 500, height: 500, crop: "limit" }],
  } as Record<string, unknown>, // 👈 This fixes the TypeScript error
});

const upload = multer({ storage });

export default upload;
