
import { Router } from "express";
import routeNotFound from "../middleware/not-found";
import authRoute from "../modules/auth/auth-route";
import orderRoute from "../modules/order/order-route";
import productRoute from "../modules/product/product-route";
import favouriteRoute from "../modules/favourite/favourite-route";

const router = Router();

router.use(authRoute)

router.use(orderRoute)

router.use(productRoute)

router.use(favouriteRoute)

router.use(routeNotFound);




export default router;
