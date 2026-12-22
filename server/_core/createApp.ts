import "dotenv/config";
import express from "express";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth.js";
import { registerStorageProxy } from "./storageProxy.js";
import { appRouter } from "../routes/app.router.js";
import { createContext } from "./context.js";
import { RETIRED_DESTINATION_PATHS } from "../../shared/config/destinations.js";

export async function createApp() {
  const app = express();

  // Permanent 301 redirect to canonical domain https://www.nawinseducation.com
  // Gated by ENABLE_CANONICAL_REDIRECT=true so production redirects are only activated after DNS/SSL review.
  app.use((req, res, next) => {
    if (process.env.ENABLE_CANONICAL_REDIRECT !== "true") {
      return next();
    }
    const rawHost = (req.headers["x-forwarded-host"] || req.headers.host || "")
      .toString()
      .split(",")[0]
      .trim()
      .toLowerCase();
    const hostname = rawHost.split(":")[0];

    if (
      hostname &&
      hostname !== "www.nawinseducation.com" &&
      hostname !== "localhost" &&
      hostname !== "127.0.0.1" &&
      !hostname.endsWith(".railway.app") &&
      !hostname.endsWith(".vercel.app")
    ) {
      return res.redirect(301, `https://www.nawinseducation.com${req.originalUrl}`);
    }
    return next();
  });

  // Server-level 301 redirects for retired study destination paths (preserves query string)
  const retiredSet = new Set<string>(RETIRED_DESTINATION_PATHS);
  app.use((req, res, next) => {
    if (retiredSet.has(req.path)) {
      const qs = req.originalUrl.includes("?") ? req.originalUrl.slice(req.originalUrl.indexOf("?")) : "";
      return res.redirect(301, `/destinations${qs}`);
    }
    return next();
  });

  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // Only register the storage proxy if the built-in storage backend is configured.
  // Otherwise allow express.static to serve local `/nawins-storage` files from the public folder.
  const { ENV } = await import("./env.js");
  if (ENV.forgeApiUrl && ENV.forgeApiKey) {
    registerStorageProxy(app);
  }

  registerOAuthRoutes(app);

  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );

  // NOTE: static serving / Vite integration intentionally omitted.
  // Vercel serves static assets separately; local dev uses server/_core/index.ts.

  return app;
}

