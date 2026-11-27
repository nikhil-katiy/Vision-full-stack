import { Request, Response } from "express";
import { env } from "../../config/env";

export const getHealth = (req: Request, res: Response): void => {
  res.status(200).json({
    success: true,
    message: "Vision Backend is running",
    data: {
      status: "healthy",
      environment: env.NODE_ENV,
      timestamp: new Date().toISOString(),
    },
  });
};