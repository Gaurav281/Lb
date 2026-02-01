import Product from "../models/Product.js";
import jwt from "jsonwebtoken";

/* ───── ADMIN LOGIN ───── */
export const adminLogin = (req, res) => {
  const { password } = req.body;

  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ message: "Invalid password" });
  }

  const token = jwt.sign(
    { role: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token });
};

/* ───── CREATE PRODUCT ───── */
export const createProduct = async (req, res) => {
  const {
    title,
    slug,
    description,
    blog,
    telegramLink,
    tags
  } = req.body;

  if (!title || !slug || !description || !blog || !telegramLink) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const exists = await Product.findOne({ slug });
  if (exists) {
    return res.status(409).json({ message: "Slug already exists" });
  }

  const product = await Product.create({
    title,
    slug,
    description,
    blog,
    telegramLink,
    tags
  });

  res.status(201).json(product);
};

/* ───── DELETE PRODUCT ───── */
export const deleteProduct = async (req, res) => {
  const { slug } = req.params;

  await Product.deleteOne({ slug });

  res.json({ success: true });
};
