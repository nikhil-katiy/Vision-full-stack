import app from "./app";
import { env } from "./config/env";

const server = app.listen(env.PORT, "0.0.0.0", () => {
  console.log("----------------------------------");
  console.log("Vision Backend Started");
  console.log("----------------------------------");
  console.log(`Environment : ${env.NODE_ENV}`);
  console.log(`Port        : ${env.PORT}`);
  console.log(`API Prefix  : ${env.API_PREFIX}`);
  console.log(
    `Health URL  : http://localhost:${env.PORT}${env.API_PREFIX}/health`
  );
  console.log("----------------------------------");
});

const shutdown = (signal: string): void => {
  console.log(`${signal} received. Shutting down...`);

  server.close(() => {
    console.log("HTTP server closed successfully.");
    process.exit(0);
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));