import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();

/* 🔐 Safety guard */
if (process.env.NODE_ENV === "production") {
  console.error("❌ Seeding is disabled in production");
  process.exit(1);
}

const products = [
  {
    slug: "instagram-reels-pack",
    title: "Instagram Reels Pack",
    description: "200+ trending Instagram reels with audio and captions",
    telegramLink: "https://t.me/+examplelink1",
    tags: ["instagram", "reels", "trending"],
    rating: 4.8,
    downloads: 12500
  },
  {
    slug: "youtube-shorts-mastery",
    title: "YouTube Shorts Mastery",
    description: "Complete guide to viral YouTube shorts with templates",
    telegramLink: "https://t.me/+examplelink2",
    tags: ["youtube", "shorts", "viral"],
    rating: 4.9,
    downloads: 8900
  },
  {
    slug: "tiktok-viral-pack",
    title: "TikTok Viral Pack",
    description: "500+ TikTok video ideas that went viral",
    telegramLink: "https://t.me/+examplelink3",
    tags: ["tiktok", "viral", "ideas"],
    rating: 4.7,
    downloads: 21000
  },
  {
    slug: "premium-courses-bundle",
    title: "Premium Courses Bundle",
    description: "Digital marketing, content creation & monetization courses",
    telegramLink: "https://t.me/+examplelink4",
    tags: ["courses", "premium"],
    rating: 4.9,
    downloads: 5600
  },
  {
    slug: "creator-resources",
    title: "Creator Resources",
    description: "Templates, tools & resources for creators",
    telegramLink: "https://t.me/+examplelink5",
    tags: ["resources", "tools"],
    rating: 4.6,
    downloads: 15400
  },
  {
    slug: "pro-video-editing-pack",
    title: "Pro Video Editing Pack",
    description: "Premiere Pro & CapCut templates + transitions",
    telegramLink: "https://t.me/+examplelink6",
    tags: ["editing", "templates"],
    rating: 4.8,
    downloads: 7200
  }
];

async function seedDatabase() {
  try {
    console.log("🔌 Connecting to MongoDB...");
    await connectDB();

    console.log("🗑️ Removing existing products...");
    const deleted = await Product.deleteMany({});
    console.log(`✅ Deleted ${deleted.deletedCount} products`);

    console.log("📦 Inserting fresh products...");
    await Product.insertMany(
      products.map(p => ({
        ...p,
        active: true
      })),
      { ordered: true }
    );

    console.log(`🎉 Successfully seeded ${products.length} products`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error.message);
    process.exit(1);
  }
}

seedDatabase();
