import { Router } from "express";
import upload from "../../config/multer-config"
import { 
    getAllProducts, 
    getProductById, 
    deleteProduct, 
    updateProduct,
    createProduct
} from "./product-controller";



const productRoute = Router();

productRoute.post("/product/create", upload.single("image"), createProduct);

// GET /products with limit and offset for pagination
productRoute.get("/all/products", getAllProducts);

// GET /product/:id to get a single product
productRoute.get("/product/:id", getProductById);

// DELETE /product/:id to delete a product
productRoute.delete("/product/:id", deleteProduct);

// PUT /product/:id to update a product
productRoute.put("/product/:id", updateProduct);

export default productRoute;
