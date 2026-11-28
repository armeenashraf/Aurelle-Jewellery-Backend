
import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";

import { UPLOAD_DIR } from "./middleware/upload.js";
import { notFound, errorHandler } from "./middleware/error.js";

import Product from "./models/Product.js";
import User from "./models/User.js";
import seedProducts from "./seed/products.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Allowed frontend origins
const allowedOrigins = (
  process.env.CLIENT_URL || "http://localhost:5173"
)
  .split(",")
  .map((url) => url.trim().replace(/\/$/, ""))
  .filter(Boolean);

// CORS - Must run before other middleware
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header
      // and requests from configured frontend domains
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.log("Blocked CORS origin:", origin);
      return callback(null, false);
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 204,
  })
);

// Security
app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  })
);

// Body parser
app.use(express.json({ limit: "1mb" }));

// Logging
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// Static uploads
app.use("/uploads", express.static(UPLOAD_DIR));

// Root route
app.get("/", (req, res) => {
  res.json({
    ok: true,
    message: "Welcome to Aurelle Jewellery API",
  });
});

// Database seeding
async function seedIfEmpty() {
  try {
    if ((await Product.countDocuments()) === 0) {
      await Product.insertMany(seedProducts);
      console.log("Starter products added");
    }

    if ((await User.countDocuments({ isAdmin: true })) === 0) {
      const email =
        process.env.ADMIN_EMAIL || "admin@aurelle.com";

      const existing = await User.findOne({ email });

      if (existing) {
        existing.isAdmin = true;
        await existing.save();
      } else {
        if (!process.env.ADMIN_PASSWORD) {
          throw new Error("ADMIN_PASSWORD is missing");
        }

        await User.create({
          name: "Store Admin",
          email,
          password: process.env.ADMIN_PASSWORD,
          isAdmin: true,
        });
      }

      console.log("Admin account ready");
    }
  } catch (err) {
    console.error("Starter data error:", err.message);
    throw err;
  }
}

// Initialize database once per running instance
let initializationPromise = null;

function initializeApp() {
  if (!initializationPromise) {
    initializationPromise = (async () => {
      if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing");
      }

      await connectDB();
      await seedIfEmpty();
    })().catch((err) => {
      initializationPromise = null;
      throw err;
    });
  }

  return initializationPromise;
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    message: "Aurelle API is running",
  });
});

// Ensure database is ready before API requests
app.use(async (req, res, next) => {
  try {
    await initializeApp();
    next();
  } catch (err) {
    next(err);
  }
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/upload", uploadRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Local development only
if (process.env.VERCEL !== "1") {
  initializeApp()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`API running on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.error("Server startup failed:", err.message);
      process.exitCode = 1;
    });
}

export default app;
