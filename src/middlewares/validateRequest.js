
export const validateBody =
  (schema) =>
  (req, res, next) => {
    try {
      // Convertir strings numéricas a número cuando aplica (útil p/ JSON enviado como texto)
      const parsed =
        schema.parse(
          typeof req.body === "string" ? JSON.parse(req.body) : req.body
        );
      req.validatedBody = parsed;
      next();
    } catch (err) {
      if (err?.issues) {
        return res.status(400).json({
          error: "VALIDATION_ERROR",
          details: err.issues.map((i) => ({
            path: i.path.join("."),
            message: i.message,
          })),
        });
      }
      next(err);
    }
  };
