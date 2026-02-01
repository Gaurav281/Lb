import express from "express";
import {
  getProducts,
  getProductBySlug,
  getTelegramLink
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:slug", getProductBySlug);
router.get("/:slug/telegram", getTelegramLink);

export default router;
