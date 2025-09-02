
import { Product } from "../models/Product.js";
import  asyncHandler  from "../utils/asyncHandler.js";

// GET /api/products
export const getProducts = asyncHandler(async (req, res) => {
  const {
    q,
    category,
    inStock,
    minPrice,
    maxPrice,
    sort = "-createdAt",
    page = 1,
    limit = 10,
  } = req.query;

  const filter = {};
  if (q) {
    // Usa índice de texto (name/description)
    filter.$text = { $search: q };
  }
  if (category) filter.category = category;
  if (typeof inStock !== "undefined") {
    if (inStock === "true" || inStock === true) filter.inStock = true;
    if (inStock === "false" || inStock === false) filter.inStock = false;
  }
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.max(1, Math.min(100, parseInt(limit)));
  const skip = (pageNum - 1) * limitNum;

  const [items, total] = await Promise.all([
    Product.find(filter).sort(sort).skip(skip).limit(limitNum),
    Product.countDocuments(filter),
  ]);

  res.json({
    data: items,
    pagination: {
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
      limit: limitNum,
    },
  });
});

// GET /api/products/:id
export const getProductById = asyncHandler(async (req, res) => {
  const item = await Product.findById(req.params.id);
  if (!item) return res.status(404).json({ error: "NOT_FOUND" });
  res.json(item);
});

// POST /api/products
export const createProduct = asyncHandler(async (req, res) => {
  const doc = await Product.create(req.validatedBody);
  res.status(201).json(doc);
});

// PATCH /api/products/:id
export const updateProduct = asyncHandler(async (req, res) => {
  const doc = await Product.findByIdAndUpdate(req.params.id, req.validatedBody, {
    new: true,
    runValidators: true,
  });
  if (!doc) return res.status(404).json({ error: "NOT_FOUND" });
  res.json(doc);
});

// DELETE /api/products/:id
export const deleteProduct = asyncHandler(async (req, res) => {
  const result = await Product.findByIdAndDelete(req.params.id);
  if (!result) return res.status(404).json({ error: "NOT_FOUND" });
  res.status(204).send();
});
