import { Request, Response } from "express";
import Favourite from "../../models/favourite-model"; 
import { createdResponse, errorResponse, badReqResponse, notFoundResponse, devResponse } from "../../utils/response-util"; 
import { favouriteValidation } from "./favourite-validation"; 

// Controller for handling adding/removing favourites
export const handleFavourite = async (req: Request, res: Response): Promise<any> => {
  try {
    const { type, productId } = req.params;
    console.log("User Object:", req.user);
    
    // Ensure we correctly extract the user ID
    const userId = req.user?.uid; // Change from req.user?.id to req.user?.uid

    console.log(userId);

    // Validate request data
    const { error } = favouriteValidation.validate({ productId, userId });
    if (error) return badReqResponse(res, error.details[0].message);

    // Add to favourites
    if (type === "add") {
      // Check if product already in favourites
      const exists = await Favourite.findOne({ productId, userId });
      if (exists) return badReqResponse(res, "Product already in favourites");

      const favourite = new Favourite({ productId, userId });
      await favourite.save();
      return createdResponse(res, "Product added to favourites", favourite);
    }

    // Remove from favourites
    if (type === "remove") {
      const result = await Favourite.findOneAndDelete({ productId, userId });
      if (!result) return notFoundResponse(res, "Product not found in favourites");
      return devResponse(res, { message: "Product removed from favourites" });
    }

    // Invalid type error
    return badReqResponse(res, "Invalid type. Use 'add' or 'remove'");
  } catch (error) {
    console.error(error);
    return errorResponse(res);
  }
};
