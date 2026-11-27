import { env } from "../config/env";

const verifySupabaseConnection = async (): Promise<void> => {
  const healthUrl = `${env.SUPABASE_URL.replace(/\/$/, "")}/auth/v1/health`;

  try {
    const response = await fetch(healthUrl, {
      method: "GET",
      headers: {
        apikey: env.SUPABASE_PUBLISHABLE_KEY,
      },
    });

    const responseBody = await response.text();

    console.log("Supabase Auth Health Check");
    console.log("--------------------------");
    console.log(`HTTP Status: ${response.status}`);
    console.log(`Status: ${response.ok ? "CONNECTED" : "FAILED"}`);

    if (response.ok) {
      console.log("Supabase local Auth service is reachable.");
      return;
    }

    console.error("Supabase health endpoint returned an error.");
    console.error("Response:", responseBody);

    process.exitCode = 1;
  } catch (error) {
    console.error("Supabase connection check failed.");

    if (error instanceof Error) {
      console.error("Reason:", error.message);
    }

    process.exitCode = 1;
  }
};

void verifySupabaseConnection();