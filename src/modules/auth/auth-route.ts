import { Router } from "express";
import { 
  signup, login  
} from "./auth-controller";

const authRoute = Router();

authRoute.post("/create-user", signup);


authRoute.post("/login-user", login);

export default authRoute;