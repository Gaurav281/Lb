import Unlock from "../models/Unlock.js";

/* ───── START NEW UNLOCK SESSION ───── */
export const startSession = async (req, res) => {
  try {
    const { sessionId, productId } = req.body;

    if (!sessionId || !productId) {
      return res.status(400).json({ message: "Invalid request" });
    }

    // Delete any existing session for same product + session
    await Unlock.deleteMany({
      sessionId,
      productSlug: productId
    });

    const unlock = await Unlock.create({
      sessionId,
      productSlug: productId,
      progress: 0,
      expiresAt: new Date(Date.now() + 30 * 60 * 1000) // 30 min
    });

    res.json({ progress: unlock.progress });
  } catch (err) {
    console.error("startSession error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ───── NEXT UNLOCK STEP (25%) ───── */
export const nextStep = async (req, res) => {
  try {
    const { sessionId, productId } = req.body;

    const unlock = await Unlock.findOne({
      sessionId,
      productSlug: productId
    });

    if (!unlock) {
      return res.status(403).json({ message: "Session expired" });
    }

    if (unlock.progress >= 100) {
      return res.json({ progress: 100 });
    }

    unlock.progress += 25;
    await unlock.save();

    res.json({ progress: unlock.progress });
  } catch (err) {
    console.error("nextStep error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
