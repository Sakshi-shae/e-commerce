const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  discount: { type: Number },
  image: { type: Buffer },
  bgcolor: { type: String, default: '#ffffff' },
  panelcolor: { type: String, default: '#f0f0f0' },
  textcolor: { type: String, default: '#000000' }
});

module.exports = mongoose.model('Product', productSchema);
