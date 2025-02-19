import { Router } from "express";
import { 
    getAllProducts, 
    getProductById, 
    deleteProduct, 
    updateProduct 
} from "./product-controller";

const productRoute = Router();

// GET /products with limit and offset for pagination
productRoute.get("/products", getAllProducts);

// GET /product/:id to get a single product
productRoute.get("/product/:id", getProductById);

// DELETE /product/:id to delete a product
productRoute.delete("/product/:id", deleteProduct);

// PUT /product/:id to update a product
productRoute.put("/product/:id", updateProduct);

export default productRoute;
