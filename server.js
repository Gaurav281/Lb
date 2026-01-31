// server.js (or app.js/index.js)
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import unlockRoutes from "./routes/unlockRoutes.js";
import rateLimiter from "./middleware/rateLimiter.js";
import adminRoutes from './routes/admin.js';


dotenv.config();
connectDB();
const app = express();

// Middleware
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
}));

app.use(express.json());
app.use(helmet());
app.use(rateLimiter);

// Routes
app.use('/api/products', productRoutes); // route for products
app.use('/api/admin', adminRoutes); // route for admin
app.use('/api/unlock', unlockRoutes); // Your existing unlock routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// Root route
app.get('/', (req, res) => {
  res.send('Unlock App API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});