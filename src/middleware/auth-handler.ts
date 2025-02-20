import { Request, Response, NextFunction } from "express";
import JWTService from "../services/jwt-service";
import response from "../utils/response-util";

const authHandler = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers["authorization"];

    if (!authHeader) {
      response(res, 401, "Access token is missing");
      return;
    }

    if (!authHeader.startsWith("Bearer ")) {
      response(res, 401, "Authorization header must be in the format: Bearer <token>");
      return;
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      response(res, 401, "Invalid token format");
      return;
    }

    // Create an instance of JWTService
    const jwtService = new JWTService();

    // Verify the token
    const decode = jwtService.verifyAccessToken(token);
    if (!decode) {
      response(res, 401, "Invalid access token or expired");
      return;
    }

    // Store the decoded JWT in req.user
    req.user = decode;

    next();
  } catch (error) {
    response(res, 401, "JWT token Invalid");
  }
};

export default authHandler;
