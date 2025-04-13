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
    const { name, price, quantity, category, alcoholPercentage } = req.body;

    console.log("Raw Request Body:", req.body);

    // Ensure image is uploaded
    if (!req.file) return badReqResponse(res, "Product image is required");

    // Check if product already exists (by name)
    const existingProduct = await Product.findOne({ name });
    if (existingProduct) {
      return badReqResponse(res, "Product with this name already exists");
    }

    // Convert numeric fields
    const validatedData = {
      name,
      price: Number(price),
      quantity: Number(quantity),
      category,
      alcoholPercentage: Number(alcoholPercentage),
      imageUrl: (req.file as any).path, // Cloudinary image URL
    };

    // Validate Request Data
    const { error } = productValidation.validate(validatedData);
    if (error) return badReqResponse(res, error.details[0].message);

    // Create new product
    const product = await Product.create(validatedData);

    return createdResponse(res, "Product created successfully", product);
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
    const products = await Product.find().skip(skip).limit(limit).sort({ createdAt: -1 });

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
    // const { error } = productValidation.validate(req.body, { allowUnknown: true });
    // if (error) {
    //   return badReqResponse(res, error.message);
    // }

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

export const getAllDealProducts = async (req: Request, res: Response): Promise<any> => {
  try {
    const page = parseInt(req.query.page as string) || 1; // Default to page 1
    const limit = parseInt(req.query.limit as string) || 10; // Default limit of 10
    const skip = (page - 1) * limit;

    // Fetch products with pagination
    const products = await Product.find({ deal: true }).skip(skip).sort({ createdAt: -1 });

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
    console.error("Error fetching deals products:", error);
    return errorResponse(res);
  }
};

export const updateDeal = async (req: Request, res: Response): Promise<any> => {
  try {
    const { productId } = req.params;
    const { name, discount } = req.body;
    console.log(req.body);
    const { active } = req.query;

    const p = await Product.findByIdAndUpdate(
      productId,
      { dealName: name, discount, deal: active ?? false },
      { new: true }
    );
    return response(res, 200, p);
  } catch (error) {
    console.error("Error making product deal:", error);
    return errorResponse(res);
  }
};
