const Product = require('../models/Product');

// CREATE
exports.createProduct = async (req, res) => {
  try {

    const productData = { ...req.body };

    if (req.file) {
      productData.image = req.file.path;
    }

    const product = await Product.create(productData);

    res.status(201).json(product);

  } catch (err) {

    res.status(400).json({
      error: err.message
    });

  }
};

// GET ALL WITH PAGINATION
exports.getAllProducts = async (req, res) => {
  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
     Product.find()
  .select("name price image inStock")
  .skip(skip)
  .limit(limit),
      Product.countDocuments()
    ]);

    res.status(200).json({
      data: products,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total
      }
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};

// GET BY ID
exports.getProductById = async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    res.json(product);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};

// UPDATE
exports.updateProduct = async (req, res) => {
  try {

    const productData = {
      ...req.body
    };

    if (req.file) {
      productData.image = req.file.path;
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      productData,
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    res.json(product);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};

// DELETE
exports.deleteProduct = async (req, res) => {
  try {

    const product =
      await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    res.json({
      message: 'Product deleted successfully'
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};

// SEARCH PRODUCTS
exports.searchProducts = async (req, res) => {
  try {

    const { query } = req.query;

    const products = await Product.find(
      {
        $text: {
          $search: query
        }
      },
      {
        score: {
          $meta: "textScore"
        }
      }
    )
    .sort({
      score: {
        $meta: "textScore"
      }
    });

    res.status(200).json(products);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};