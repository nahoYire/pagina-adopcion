// models/Adoption.js
const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  petId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true },
  message: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Adoption', adoptionSchema);