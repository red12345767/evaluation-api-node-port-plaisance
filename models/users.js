const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  username: { 
    type: String, 
    required: true,
    trim: true
  },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    trim: true
  },
  password: { 
    type: String, 
    required: true 
  }
}, {
  timestamps: true
});

// CORRECTION ICI : On utilise une fonction async SANS le paramètre "next"
userSchema.pre('save', async function() {
  // Si le mot de passe n'est pas modifié, on arrête la fonction ici
  if (!this.isModified('password')) return;
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    // Plus besoin d'appeler next(), la fonction async sait qu'elle a fini toute seule
  } catch (error) {
    throw new Error(error);
  }
});

module.exports = mongoose.model('User', userSchema);