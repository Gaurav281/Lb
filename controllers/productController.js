import Product from "../models/Product.js";

/* ───── GET ALL PRODUCTS (NO BLOG, NO TELEGRAM) ───── */
export const getProducts = async (req, res) => {
  const products = await Product.find(
    { active: true },
    { telegramLink: 0, blog: 0 }
  ).sort({ createdAt: -1 });

  res.json(products);
};

/* ───── GET SINGLE PRODUCT (WITH BLOG) ───── */
export const getProductBySlug = async (req, res) => {
  const { slug } = req.params;

  const product = await Product.findOne(
    { slug, active: true },
    { telegramLink: 0 } // hide link until unlocked
  );

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
};

/* ───── GET TELEGRAM LINK (AFTER UNLOCK) ───── */
export const getTelegramLink = async (req, res) => {
  const { slug } = req.params;

  const product = await Product.findOne({ slug, active: true });

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json({ telegramLink: product.telegramLink });
};
