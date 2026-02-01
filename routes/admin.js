import express from "express";
import jwt from "jsonwebtoken";
import {
  adminLogin,
  createProduct,
  deleteProduct
} from "../controllers/adminController.js";

const router = express.Router();

/* ───── AUTH MIDDLEWARE ───── */
const authenticateAdmin = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return res.sendStatus(401);

  const token = header.split(" ")[1];
  if (!token) return res.sendStatus(401);

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.sendStatus(403);
  }
};

/* ───── ROUTES ───── */
router.post("/login", adminLogin);
router.post("/products", authenticateAdmin, createProduct);
router.delete("/products/:slug", authenticateAdmin, deleteProduct);

export default router;
