import jwt from "jsonwebtoken";
import User from "../models/User.js";
import asyncHandler from "./asyncHandler.js";

export const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    res.status(401);
    throw new Error("Please sign in to continue");
  }
  let user = null;
  try {
    const { id } = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    user = await User.findById(id);
  } catch {
    res.status(401);
    throw new Error("Your session expired. Please sign in again");
  }
  if (!user) {
    res.status(401);
    throw new Error("Account not found");
  }
  req.user = user;
  next();
});

export const admin = (req, res, next) => {
  if (req.user?.isAdmin) return next();
  res.status(403);
  next(new Error("Admin access only"));
};
