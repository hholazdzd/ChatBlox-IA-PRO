
import rateLimit from "express-rate-limit";

export const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    error: "Demasiadas solicitudes. Espera un momento."
  }
});

export function validateChat(req, res, next) {
  const { messages } = req.body || {};

  if (!Array.isArray(messages)) {
    return res.status(400).json({
      error: "Formato de conversación inválido."
    });
  }

  if (messages.length > 100) {
    return res.status(400).json({
      error: "Conversación demasiado larga."
    });
  }

  next();
}
