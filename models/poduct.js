const mongoose = require('mongoose');
const schiema = mongoose.Schema;

const productSchiema = new schiema({
    title: {type: String, required: true},
    description: {type: String, required: true},
    price: {type: Number, required: true},
    category: {type: String, required: true},
    inStock: {type: Boolean, default: true},
    img:String
});
const Product = mongoose.model('Products', productSchiema);
module.exports = Product;
