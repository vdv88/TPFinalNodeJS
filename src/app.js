
import express from "express";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import productRouter from "./routes/product.routes.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";

const app = express();

// Middlewares base
app.use(helmet());
app.use(cors()); // ⚠️ En producción, configuralo con { origin: ["https://tu-frontend.com"] }
app.use(morgan("dev"));
app.use(express.json());

// Rutas
app.use("/api/products", productRouter);

// Healthcheck
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// 404 + Handler de errores
app.use(notFound);
app.use(errorHandler);

export default app;
