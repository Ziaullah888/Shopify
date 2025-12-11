const express = require("express");

const router = express.Router();

const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

// Import both middlewares from the same file
const { authUser, authAdmin } = require("../middleware/authMiddleware");

// PUBLIC ROUTES
router.get("/", getAllProducts);
router.get("/:id", getProductById);

// ADMIN-ONLY ROUTES
router.post("/", authUser, authAdmin, createProduct);
router.put("/:id", authUser, authAdmin, updateProduct);
router.delete("/:id", authUser, authAdmin, deleteProduct);

module.exports = router;
