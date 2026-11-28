import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import products from "./products.js";

const destroyOnly = process.argv.includes("--destroy");

async function run() {
  await connectDB();

  await Promise.all([Order.deleteMany(), Product.deleteMany(), User.deleteMany()]);
  console.log("Cleared users, products and orders");

  if (!destroyOnly) {
    await User.create({
      name: "Store Admin",
      email: process.env.ADMIN_EMAIL || "admin@aurelle.com",
      password: process.env.ADMIN_PASSWORD || "Admin@12345",
      isAdmin: true,
    });
    await User.create({
      name: "Demo Customer",
      email: "customer@aurelle.com",
      password: "Customer@123",
    });
    await Product.insertMany(products);
    console.log(`Created 2 users and ${products.length} products`);
    console.log(`Admin login: ${process.env.ADMIN_EMAIL || "admin@aurelle.com"}`);
  }

  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
