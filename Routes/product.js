const express = require('express');
const product = require('../models/poduct');

const productRoutes = express.Router();

//add product routes here
productRoutes.post('/add', async (req, res) => {
    try {
        const newProduct = new product(req.body);
        await newProduct.save();
        res.status(201).send(newProduct);
    } catch (error) {
        res.status(400).send(error);
    }
});




//get all products
productRoutes.get('/', async (req, res) => {
    try {
        const products = await product.find();
        res.status(200).send(products);
    } catch (error) {
        res.status(500).send(error);
    }});



//get product by id
productRoutes.get('/:id', async (req, res) => {
    try {
        const foundProduct = await product.findById(req.params.id);
        if (!foundProduct) {
            return res.status(404).send({ message: 'Product not found' });
        }
        res.status(200).send(foundProduct);
    } catch (error) {
        res.status(500).send(error);
    }
});





//delete product by id
productRoutes.delete('/:id', async (req, res) => {
    try {
        const deletedProduct = await product.findByIdAndDelete(req.params.id);    
        if (!deletedProduct) {
            return res.status(404).send({ message: 'Product not found' });
        }
        res.status(200).send({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).send(error);
    }
});




//update product by id
productRoutes.put('/:id', async (req, res) => {
    try {
        const updatedProduct = await product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedProduct) {
            return res.status(404).send({ message: 'Product not found' });
        }
        res.status(200).send(updatedProduct);
    } catch (error) {
        res.status(400).send(error);
    }
});




module.exports = productRoutes;