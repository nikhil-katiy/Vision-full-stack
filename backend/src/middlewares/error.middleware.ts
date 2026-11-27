import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/app-error";
import { env } from "../config/env";

export const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (res.headersSent) {
    next(err);
    return;
  }

  const isOperational = err instanceof AppError;

  const statusCode = isOperational
    ? err.statusCode
    : 500;

  const message = isOperational
    ? err.message
    : "Internal server error";

  const errorCode = isOperational
    ? err.errorCode
    : "INTERNAL_SERVER_ERROR";

  if (!isOperational || statusCode >= 500) {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    errorCode,
    ...(isOperational && err.details && {
      details: err.details,
    }),
    ...(env.NODE_ENV === "development" && {
      stack: err.stack,
    }),
  });
};