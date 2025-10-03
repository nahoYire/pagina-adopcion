// routes/pets.js

const express = require('express');
const router = express.Router();
const Pet = require('../models/Pet');

// GET: Obtener todas las mascotas
router.get('/', async (req, res) => {
  try {
    const pets = await Pet.find();
    res.json(pets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;