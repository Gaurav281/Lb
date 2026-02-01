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
import originCheck from "./middleware/originCheck.js";

dotenv.config();
connectDB();
const app = express();

// Middleware
const allowedOrigins = [
  "https://www.helpgate.vercel.app",
  "http://localhost:5173", // Vite
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (Postman, curl) ONLY if you want
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


app.use(originCheck);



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