import { NextFunction, Request, Response } from "express";
import { Error as MongooseError } from "mongoose";
import { CustomHttpError } from "../custom-errors/index";
import secret from "../config/secret-config";
import { AxiosError } from "axios";

const { CastError, ValidationError } = MongooseError;

const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.log(error);

  if (error instanceof CustomHttpError) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }

  if (error instanceof CastError) {
    const path = error.path === "_id" ? "id" : error.path;
    const message = `${path} expected ${error.kind}`;
    res.status(400).json({ message });
    return;
  }

  if (error instanceof AxiosError) {
    const message = `${error.message} \n ${error.stack}`;
    res.status(400).json({ message });
    return;
  }

  // @ts-expect-error Handling Mongoose duplicate key error
  if (error.code === 11000) {
    // @ts-expect-error
    const message = `${Object.keys(error.keyValue)} already exists`;
    res.status(400).json({ message });
    return;
  }

  /*
    For server errors,
    return the error in development.
    This allows for the error to be viewed
    and prevents having to come back to the console to view the error.
  */
  if (secret.NODE_ENV === "development") {
    res.status(500).json({ error, message: error.message });
    return;
  }

  res.status(500).json({ message: "Internal Server Error" });
};

export default errorHandler;
