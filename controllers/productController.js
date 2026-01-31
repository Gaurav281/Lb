import Product from "../models/Product.js";

/* ───── GET ALL ACTIVE PRODUCTS ───── */
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find(
      { active: true },
      { telegramLink: 0 } // hide telegram link
    ).sort({ createdAt: -1 });

    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ───── GET TELEGRAM LINK AFTER UNLOCK ───── */
export const getTelegramLink = async (req, res) => {
  try {
    const { slug } = req.params;

    const product = await Product.findOne({ slug });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ telegramLink: product.telegramLink });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
