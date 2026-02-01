import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();

/* 🔐 SAFETY GUARD */
if (process.env.NODE_ENV === "production") {
  console.error("❌ Seeding is disabled in production");
  process.exit(1);
}

/* ───── SEED DATA ───── */
const products = [
  {
    slug: "instagram-reels-pack",
    title: "Instagram Reels Pack",
    description: "200+ trending Instagram reels with audio and captions",
    blog: `
      <h2>What you’ll get</h2>
      <p>This pack contains over <b>200 trending Instagram reels</b> with:</p>
      <ul>
        <li>Viral audio</li>
        <li>Ready captions</li>
        <li>High engagement formats</li>
      </ul>
      <p>Perfect for creators who want fast growth.</p>
    `,
    telegramLink: "https://t.me/+examplelink1",
    tags: ["instagram", "reels", "trending"],
    active: true
  },
  {
    slug: "youtube-shorts-mastery",
    title: "YouTube Shorts Mastery",
    description: "Complete guide to viral YouTube shorts with templates",
    blog: `
      <h2>YouTube Shorts Growth System</h2>
      <p>Learn how creators go viral using:</p>
      <ul>
        <li>Hook strategies</li>
        <li>Retention tricks</li>
        <li>Reusable templates</li>
      </ul>
      <p>Beginner to advanced level.</p>
    `,
    telegramLink: "https://t.me/+examplelink2",
    tags: ["youtube", "shorts", "viral"],
    active: true
  },
  {
    slug: "tiktok-viral-pack",
    title: "TikTok Viral Pack",
    description: "500+ TikTok video ideas that went viral",
    blog: `
      <h2>TikTok Viral Blueprint</h2>
      <p>Includes:</p>
      <ul>
        <li>500+ proven video ideas</li>
        <li>Trend breakdowns</li>
        <li>Posting strategies</li>
      </ul>
      <p>Works for all niches.</p>
    `,
    telegramLink: "https://t.me/+examplelink3",
    tags: ["tiktok", "viral", "ideas"],
    active: true
  },
  {
    slug: "premium-courses-bundle",
    title: "Premium Courses Bundle",
    description: "Digital marketing, content creation & monetization courses",
    blog: `
      <h2>All-in-One Course Bundle</h2>
      <p>This bundle covers:</p>
      <ul>
        <li>Digital marketing</li>
        <li>Content creation</li>
        <li>Monetization methods</li>
      </ul>
      <p>Lifetime value content.</p>
    `,
    telegramLink: "https://t.me/+examplelink4",
    tags: ["courses", "premium"],
    active: true
  },
  {
    slug: "creator-resources",
    title: "Creator Resources",
    description: "Templates, tools & resources for creators",
    blog: `
      <h2>Creator Toolbox</h2>
      <p>Includes:</p>
      <ul>
        <li>Post templates</li>
        <li>Caption formulas</li>
        <li>Growth tools</li>
      </ul>
      <p>Save time, grow faster.</p>
    `,
    telegramLink: "https://t.me/+examplelink5",
    tags: ["resources", "tools"],
    active: true
  },
  {
    slug: "pro-video-editing-pack",
    title: "Pro Video Editing Pack",
    description: "Premiere Pro & CapCut templates + transitions",
    blog: `
      <h2>Professional Editing Assets</h2>
      <p>This pack provides:</p>
      <ul>
        <li>CapCut templates</li>
        <li>Premiere Pro presets</li>
        <li>Smooth transitions</li>
      </ul>
      <p>Perfect for short-form content.</p>
    `,
    telegramLink: "https://t.me/+examplelink6",
    tags: ["editing", "templates"],
    active: true
  }
];

/* ───── SEED FUNCTION ───── */
async function seedDatabase() {
  try {
    console.log("🔌 Connecting to MongoDB...");
    await connectDB();

    console.log("🗑️ Deleting existing products...");
    const result = await Product.deleteMany({});
    console.log(`✅ Deleted ${result.deletedCount} products`);

    console.log("📦 Inserting fresh products...");
    await Product.insertMany(products, { ordered: true });

    console.log(`🎉 Successfully seeded ${products.length} products`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  }
}

seedDatabase();
