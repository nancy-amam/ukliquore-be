import { Request, Response } from "express";
import Product from "../../models/product-model";
import { productValidation } from "./product-validation";
import response, {
  createdResponse,
  errorResponse,
  badReqResponse,
  notFoundResponse,
  devResponse,
} from "../../utils/response-util";

// ✅ GET /products - Fetch all products with pagination
export const getAllProducts = async (req: Request, res: Response): Promise<any> => {
    try {
        const limit = parseInt(req.query.limit as string) || 10;
        const offset = parseInt(req.query.offset as string) || 0;

        const products = await Product.find().skip(offset).limit(limit);
        
        return devResponse(res, { message: "Products retrieved", products });
    } catch (error) {
        console.error("Error fetching products:", error);
        return errorResponse(res);
    }
};

// ✅ GET /product/:id - Get a single product by ID
export const getProductById = async (req: Request, res: Response): Promise<any> => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);

        if (!product) {
            return notFoundResponse(res, "Product not found");
        }

        return devResponse(res, { message: "Product retrieved", product });
    } catch (error) {
        console.error("Error fetching product:", error);
        return errorResponse(res);
    }
};

// ✅ DELETE /product/:id - Delete a product
export const deleteProduct = async (req: Request, res: Response): Promise<any> => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return notFoundResponse(res, "Product not found");
        }

        return devResponse(res, { message: "Product deleted successfully" });
    } catch (error) {
        console.error("Error deleting product:", error);
        return errorResponse(res);
    }
};

// ✅ PUT /product/:id - Update a product dynamically
export const updateProduct = async (req: Request, res: Response): Promise<any> => {
    try {
        const { id } = req.params;

        // Validate input data
        const { error } = productValidation.validate(req.body, { allowUnknown: true });
        if (error) {
            return badReqResponse(res, error.message);
        }

        const updatedProduct = await Product.findByIdAndUpdate(id, req.body, { new: true });

        if (!updatedProduct) {
            return notFoundResponse(res, "Product not found");
        }

        return devResponse(res, { message: "Product updated successfully", updatedProduct });
    } catch (error) {
        console.error("Error updating product:", error);
        return errorResponse(res);
    }
};
