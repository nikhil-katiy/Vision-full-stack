import { Response } from "express";

interface ApiResponseOptions<T> {
  message: string;
  data?: T;
}

export const sendSuccess = <T>(
  res: Response,
  options: ApiResponseOptions<T>,
  statusCode: number = 200
): void => {
  res.status(statusCode).json({
    success: true,
    message: options.message,
    ...(options.data !== undefined && { data: options.data }),
  });
};