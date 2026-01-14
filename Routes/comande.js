const express = require('express');
const comande = require('../models/comande');

const comandeRoutes = express.Router();

//add comande routes here
comandeRoutes.post('/add', async (req, res) => {
    try {
        const newComande = new comande(req.body);     
        await newComande.save();
        res.status(201).send(newComande);
    } catch (error) {
        res.status(400).send(error);
    }
});




//get all comandes
comandeRoutes.get('/', async (req, res) => {
    try {
        const comandes = await comande.find();
        res.status(200).send(comandes);
    } catch (error) {
        res.status(500).send(error);
    }});



//get comande by id
comandeRoutes.get('/:id', async (req, res) => {
    try {
        const foundComande = await comande.findById(req.params.id);
        if (!foundComande) {
            return res.status(404).send({ message: 'comande not found' });
        }
        res.status(200).send(foundComande);
    } catch (error) {
        res.status(500).send(error);
    }
});





//delete comande by id
comandeRoutes.delete('/:id', async (req, res) => {
    try {
        const deletedComande = await comande.findByIdAndDelete(req.params.id);    
        if (!deletedComande) {
            return res.status(404).send({ message: 'comande not found' });
        }
        res.status(200).send({ message: 'comande deleted successfully' });
    } catch (error) {
        res.status(500).send(error);
    }
});




//update comande by id
comandeRoutes.put('/:id', async (req, res) => {
    try {
        const updatedComande = await comande.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedComande) {
            return res.status(404).send({ message: 'comande not found' });
        }
        res.status(200).send(updatedComande);
    } catch (error) {
        res.status(400).send(error);
    }
});




module.exports = comandeRoutes;