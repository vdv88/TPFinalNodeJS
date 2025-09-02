
import { Router } from "express";
import mongoose from "mongoose";
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  updateProduct,
} from "../controllers/product.controller.js";
import { validateBody } from "../middlewares/validateRequest.js";
import {
  productCreateSchema,
  productUpdateSchema,
} from "../schemas/product.schema.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = Router();


router.param("id", (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "INVALID_ID" });
  }
  next();
});


router.get("/", asyncHandler(getProducts));
router.get("/:id", asyncHandler(getProductById));
router.post("/", validateBody(productCreateSchema), asyncHandler(createProduct));
router.patch("/:id", validateBody(productUpdateSchema), asyncHandler(updateProduct));
router.delete("/:id", asyncHandler(deleteProduct));

export default router;
