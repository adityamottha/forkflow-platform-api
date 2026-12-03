import "./config/config.env.js";
import express from "express";
import type { Express } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app: Express = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ limit: "16kb", extended: true }));
app.use(express.static("public/temp"));
app.use(cookieParser());

// AUTH ROUTES ===========================
import auth from "./modules/auth/auth.route.js";
app.use("/api/v1/auth", auth);

// PROFILE ROUTES ======================
import profileRoutes from "./modules/profile/routes/profile.routes.js";
app.use("/api/v1/profile", profileRoutes);

// ADDRESS ROUTES ========================
import addressRoutes from "./modules/profile/routes/address.routes.js";
app.use("/api/v1/profile/addresses", addressRoutes);

// ERROR-MIDDLEWARE======================================
import errorMiddleware from "./middleware/error.middleware.js";
app.use(errorMiddleware);
export default app;

// APPLICATION ROUTES =======================================
import applicationRoutes from "./modules/application/routes/application.routes.js";
import adminApplicationRoutes from "./modules/application/routes/admin-application.routes.js";

app.use("/api/v1/restaurant-applications", applicationRoutes);
app.use("/api/v1/admin/restaurant-applications", adminApplicationRoutes);
