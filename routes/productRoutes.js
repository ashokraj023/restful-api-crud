const upload = require("../middleware/upload");
const router = require('express').Router();
const { protect } = require("../middleware/auth");

const productController =
require('../controllers/productController');

const {
  validateProduct
} = require('../middleware/validateProduct');

router.post(
  '/',
  protect,
  upload.single("image"),
  validateProduct,
  productController.createProduct
);

router.get(
  '/',
  productController.getAllProducts
);

router.get(
  "/search",
  productController.searchProducts
);

router.get(
  '/:id',
  productController.getProductById
);

router.put(
  "/:id",
  protect,
  upload.single("image"),
  productController.updateProduct
);

router.delete(
  '/:id',
  protect,
  productController.deleteProduct
);

module.exports = router;