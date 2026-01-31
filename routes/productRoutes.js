import express from "express";
import {
  getProducts,
  getTelegramLink
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:slug/telegram", getTelegramLink);

export default router;
