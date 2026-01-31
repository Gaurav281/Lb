import express from "express";
import jwt from "jsonwebtoken";
import Product from "../models/Product.js";

const router = express.Router();

/* ───── ADMIN LOGIN ───── */
router.post("/login", (req, res) => {
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({ message: "Password required" });
  }

  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ message: "Invalid password" });
  }

  const token = jwt.sign(
    { role: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({ token });
});

/* ───── ADMIN AUTH MIDDLEWARE ───── */
const requireAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

/* ───── CREATE PRODUCT ───── */
router.post("/products", requireAdmin, async (req, res) => {
  try {
    const { slug, title, description, telegramLink } = req.body;

    if (!slug || !title || !telegramLink) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const product = await Product.create({
      slug,
      title,
      description,
      telegramLink,
      active: true
    });

    res.json(product);
  } catch (err) {
    console.error("Create product error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ───── DELETE PRODUCT ───── */
router.delete("/products/:slug", requireAdmin, async (req, res) => {
  try {
    const { slug } = req.params;

    await Product.deleteOne({ slug });

    res.json({ success: true });
  } catch (err) {
    console.error("Delete product error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
