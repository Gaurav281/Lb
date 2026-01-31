import express from "express";
import { startSession, nextStep } from "../controllers/unlockController.js";

const router = express.Router();

router.post("/start", startSession);
router.post("/next", nextStep);

export default router;
