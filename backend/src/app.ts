import express, { Application } from "express";
import cors from "cors";
import helmet from "helmet";

import { env } from "./config/env";
import healthRoutes from "./modules/health/health.routes";
import { notFoundMiddleware } from "./middlewares/not-found.middleware";
import { errorMiddleware } from "./middlewares/error.middleware";
import { requestLoggerMiddleware } from "./middlewares/request-logger.middleware";

const app: Application = express();

// Security middleware
app.use(helmet());

// Request logger middleware
app.use(requestLoggerMiddleware);

// CORS middleware
app.use(cors());

// Request parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Health route
app.use(`${env.API_PREFIX}/health`, healthRoutes);

// 404 middleware
app.use(notFoundMiddleware);

// Global error middleware
app.use(errorMiddleware);

export default app;