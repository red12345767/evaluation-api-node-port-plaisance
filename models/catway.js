const mongoose = require('mongoose');

const catwaySchema = new mongoose.Schema({
  catwayNumber: {
    type: Number,
    required: true,
    unique: true // Le numéro doit être unique
  },
  catwayType: {
    type: String,
    required: true,
    enum: ['long', 'short'] // On limite les types possibles (optionnel mais propre)
  },
  catwayState: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Catway', catwaySchema);