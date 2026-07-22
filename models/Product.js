const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true,
    min: 0
  },

  inStock: {
    type: Boolean,
    default: true
  },

  image: {
  type: String,
  default: ""
}

}, { timestamps: true });
// Text Index for Search
productSchema.index({
  name: "text"
});

module.exports = mongoose.model('Product', productSchema);