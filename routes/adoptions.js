// routes/adoptions.js
const express = require('express');
const router = express.Router();
const Adoption = require('../models/Adoption');

// POST: Crear una nueva solicitud de adopción
router.post('/', async (req, res) => {
  try {
    const adoption = new Adoption(req.body);
    await adoption.save();
    res.status(201).json({ message: 'Solicitud de adopción enviada con éxito.' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;