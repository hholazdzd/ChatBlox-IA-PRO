
import express from "express";
import { generateResponse } from "../services/openai.js";
import {
  apiLimiter,
  validateChat
} from "../middleware/security.js";

const router = express.Router();

router.post(
  "/",
  apiLimiter,
  validateChat,
  async (req, res) => {
    try {
      const { messages, model } = req.body;

      const reply = await generateResponse(
        messages,
        model
      );

      res.json({
        success: true,
        reply
      });

    } catch (error) {
      console.error("ChatBlox:", error.message);

      res.status(500).json({
        success: false,
        error: "No se pudo generar la respuesta."
      });
    }
  }
);

export default router;
