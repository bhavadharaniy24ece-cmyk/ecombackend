const express = require("express");

const {
  getProducts,
  postProducts,
  deleteProducts,
  updateProduct,
} = require("../controllers/productController");

const router = express.Router();

router.get("/", getProducts);
router.get("/:id",getProduct);
router.post("/", postProducts);

router.delete("/:id", deleteProducts);

router.put("/:id", updateProduct);

module.exports = router; 