import { Router } from "express";
import { handleFavourite } from "./favourite-controller"; 
import authHandler from "../../middleware/auth-handler";

const favouriteRoute = Router();

// POST /favourite/:type/:productId
favouriteRoute.post("/favourite/:type/:productId", authHandler, handleFavourite);

export default favouriteRoute;
