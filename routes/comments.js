// routes/comments.js
const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');

// GET: Obtener todos los comentarios
router.get('/', async (req, res) => {
  try {
    const comments = await Comment.find().sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST: Crear un nuevo comentario
router.post('/', async (req, res) => {
  try {
    const comment = new Comment(req.body);
    await comment.save();
    res.status(201).json({ message: 'Comentario enviado con éxito.' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;