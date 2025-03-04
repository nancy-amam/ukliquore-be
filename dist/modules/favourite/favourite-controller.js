"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleFavourite = void 0;
const favourite_model_1 = __importDefault(require("../../models/favourite-model"));
const response_util_1 = require("../../utils/response-util");
const favourite_validation_1 = require("./favourite-validation");
// Controller for handling adding/removing favourites
const handleFavourite = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const { type, productId } = req.params;
        // Ensure we correctly extract the user ID
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.uid;
        console.log(userId);
        // Validate request data
        const { error } = favourite_validation_1.favouriteValidation.validate({ productId, userId });
        if (error)
            return (0, response_util_1.badReqResponse)(res, error.details[0].message);
        // Add to favourites
        if (type === "add") {
            // Check if product already in favourites
            const exists = yield favourite_model_1.default.findOne({ productId, userId });
            if (exists)
                return (0, response_util_1.badReqResponse)(res, "Product already in favourites");
            const favourite = new favourite_model_1.default({ productId, userId });
            yield favourite.save();
            return (0, response_util_1.createdResponse)(res, "Product added to favourites", favourite);
        }
        // Remove from favourites
        if (type === "remove") {
            const result = yield favourite_model_1.default.findOneAndDelete({ productId, userId });
            if (!result)
                return (0, response_util_1.notFoundResponse)(res, "Product not found in favourites");
            return (0, response_util_1.devResponse)(res, { message: "Product removed from favourites" });
        }
        // Invalid type error
        return (0, response_util_1.badReqResponse)(res, "Invalid type. Use 'add' or 'remove'");
    }
    catch (error) {
        console.error(error);
        return (0, response_util_1.errorResponse)(res);
    }
});
exports.handleFavourite = handleFavourite;
