// models/Pet.js

const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  breed: { type: String, required: true },
  type: { type: String, enum: ['perro', 'gato'], required: true },
  status: { type: String, enum: ['disponible', 'adoptado'], default: 'disponible' },
  image: { type: String, required: true },
  description: String
});

module.exports = mongoose.model('Pet', petSchema);