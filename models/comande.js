const mongoose = require('mongoose');
const schiema = mongoose.Schema;

const comandeSchiema = new schiema({
    name: {type: String, required: true},
    product: {type: String, required: true},
    price: {type: Number, required: true},
    quantity: {type: Number, required: true},
    address: {type: String, required: true},
    date: {type: Date, default: Date.now}
});
const Comande = mongoose.model('Comandes', comandeSchiema);
module.exports = Comande;

