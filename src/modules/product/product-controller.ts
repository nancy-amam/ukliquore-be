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


// ✅ POST /products - Create a new product
export const createProduct = async (req: Request, res: Response): Promise<any> => {
    try {
        // Validate input data
        const { error } = productValidation.validate(req.body);
        if (error) return badReqResponse(res, error.message);

        // Destructure required fields from the request body
        const { name, quantity, price, category, alcoholPercentage } = req.body;

        // Check if a product with the same attributes already exists
        const existingProduct = await Product.findOne({
            name,
            quantity,
            price,
            category,
            alcoholPercentage,
        });

        if (existingProduct) {
            return badReqResponse(res, "Product already exists");
        }

        // Create and save the new product
        const product = new Product(req.body);
        await product.save();

        return devResponse(res, { message: "Product created successfully", product });
    } catch (error) {
        console.error("Error creating product:", error);
        return errorResponse(res);
    }
};




export const getAllProducts = async (req: Request, res: Response): Promise<any> => {
    try {
        const page = parseInt(req.query.page as string) || 1; // Default to page 1
        const limit = parseInt(req.query.limit as string) || 10; // Default limit of 10
        const skip = (page - 1) * limit;

        // Fetch products with pagination
        const products = await Product.find().skip(skip).limit(limit);

        // Count total products
        const totalProducts = await Product.countDocuments();

        return devResponse(res, {
            message: "Products retrieved",
            products,
            pagination: {
                total: totalProducts,
                page,
                limit,
                totalPages: Math.ceil(totalProducts / limit),
            },
        });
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
