
import express from "express";

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controller/productController.js";

const router = express.Router();

// POST - Create product
router.post("/", createProduct);

// GET - Fetch all products and search
router.get("/", getProducts);



// GET - Fetch single product
router.get("/:id", getProductById);

// PUT - Update product
router.put("/:id", updateProduct);

// DELETE - Delete product
router.delete("/:id", deleteProduct);

export default router;
