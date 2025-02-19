import { Router } from "express";
import { handleFavourite } from "./favourite-controller"; 

const favouriteRoute = Router();

// POST /favourite/:type/:productId
favouriteRoute.post("/favourite/:type/:productId", handleFavourite);

export default favouriteRoute;
