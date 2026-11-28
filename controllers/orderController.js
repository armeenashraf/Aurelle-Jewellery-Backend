import Order from "../models/Order.js";
import Product from "../models/Product.js";
import asyncHandler from "../middleware/asyncHandler.js";
import {
  FREE_SHIPPING_OVER,
  SHIPPING_FEE,
  ORDER_STATUSES,
  PAYMENT_METHODS,
} from "../config/constants.js";

// POST /api/orders  (signed in)
// Prices are re-read from the database so nobody can change them from the browser.
export const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress, paymentMethod } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    res.status(400);
    throw new Error("Your bag is empty");
  }
  for (const field of ["fullName", "phone", "address", "city"]) {
    if (!shippingAddress?.[field]?.toString().trim()) {
      res.status(400);
      throw new Error(`Delivery ${field} is required`);
    }
  }
  const payment = PAYMENT_METHODS.includes(paymentMethod) ? paymentMethod : "cod";

  const products = await Product.find({ _id: { $in: items.map((i) => i.product) } });
  const byId = new Map(products.map((p) => [String(p._id), p]));

  const orderItems = [];
  for (const i of items) {
    const p = byId.get(String(i.product));
    const qty = Math.max(1, parseInt(i.qty, 10) || 1);
    if (!p) {
      res.status(400);
      throw new Error("A piece in your bag is no longer available");
    }
    if (p.stock < qty) {
      res.status(400);
      throw new Error(`${p.name}: only ${p.stock} left in stock`);
    }
    orderItems.push({
      product: p._id,
      name: p.name,
      image: p.image,
      category: p.category,
      metal: p.metal,
      price: p.price,
      qty,
    });
  }

  const itemsPrice = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shippingPrice = itemsPrice >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;

  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    shippingAddress,
    paymentMethod: payment,
    itemsPrice,
    shippingPrice,
    totalPrice: itemsPrice + shippingPrice,
  });

  await Promise.all(
    orderItems.map((i) => Product.updateOne({ _id: i.product }, { $inc: { stock: -i.qty } }))
  );

  res.status(201).json(order);
});

// GET /api/orders/mine
export const getMyOrders = asyncHandler(async (req, res) => {
  res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }));
});

// GET /api/orders/:id  (owner or admin)
export const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate("user", "name email");
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }
  const ownerId = order.user._id ? String(order.user._id) : String(order.user);
  if (ownerId !== String(req.user._id) && !req.user.isAdmin) {
    res.status(403);
    throw new Error("You can only view your own orders");
  }
  res.json(order);
});

// GET /api/orders  (admin)
export const getAllOrders = asyncHandler(async (req, res) => {
  res.json(await Order.find().populate("user", "name email").sort({ createdAt: -1 }));
});

// PUT /api/orders/:id/status  (admin)
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!ORDER_STATUSES.includes(status)) {
    res.status(400);
    throw new Error("Invalid status");
  }
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }
  order.status = status;
  await order.save();
  res.json(order);
});
