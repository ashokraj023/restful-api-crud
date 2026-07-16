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
  validateProduct,
  productController.createProduct
);

router.get(
  '/',
  productController.getAllProducts
);

router.get(
  '/:id',
  productController.getProductById
);

router.put(
  '/:id',
  protect,
  productController.updateProduct
);

router.delete(
  '/:id',
  protect,
  productController.deleteProduct
);

module.exports = router;