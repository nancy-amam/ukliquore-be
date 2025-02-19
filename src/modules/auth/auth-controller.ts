import {Request , Response} from "express";
import bcrypt from "bcrypt";
import { badReqResponse, createdResponse, errorResponse, notFoundResponse } from "../../utils/response-util";
import { SignupValidation, LoginValidation } from "./auth-validation";
import User from "../../models/order-model";
import JWTService from "../../services/jwt-service";
import { sign } from "jsonwebtoken";
import {IUser}  from "../../models/user-model";


const jwtService = new JWTService();


export const signup = async (req: Request, res: Response): Promise<any>=> {

    try {
        const {error} = SignupValidation.validate(req.body);
        if (error) {
            return badReqResponse(res, error.message);}
        const {name, address, email, password} = req.body;
        const existingUser = await User.findOne({email});
        if (existingUser) {
            return badReqResponse(res, "Email already exists");
            }
        const hashedPassword = await bcrypt.hash(password, 10);
         await User.create({
                    name,
                    address,
                    email,
                    password: hashedPassword
                })
        return createdResponse( res,"User created")
    } catch (error) {
        return errorResponse(res, "Internal Server Error")
    }
};

export const login = async (req: Request, res: Response): Promise<any> => {
    try {
        const { error } = LoginValidation.validate(req.body);
        if (error) {
            return badReqResponse(res, error.message);
        }

        const { email, password } = req.body;
        const user = await User.findOne({ email }) as IUser | null; // Explicitly type user

        if (!user) {
            return notFoundResponse(res, "User not found");
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return badReqResponse(res, "Invalid email or password");
        }

        // Generate JWT tokens
        const accessToken = jwtService.createAccessToken({ uid: user.id, email: user.email });
        const refreshToken = jwtService.createRefreshToken({ uid: user.id, email: user.email });

        return createdResponse(res, "Login successful", { accessToken, refreshToken });
    } catch (error) {
        return errorResponse(res, "Internal Server Error");
    }
};
