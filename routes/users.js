const express = require('express');
const router = express.Router();

const User = require('../models/users'); 
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken'); 


// 1. AUTHENTIFICATION



router.post('/users', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    
    const user = new User({ username, email, password });
    await user.save();
    
    res.status(201).json({ message: 'Utilisateur créé !', user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CONNEXION (POST /login )

router.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(401).json({ error: 'Utilisateur non trouvé !' });
    }

    const valid = await bcrypt.compare(req.body.password, user.password);
    if (!valid) {
      return res.status(401).json({ error: 'Mot de passe incorrect !' });
    }

    res.status(200).json({
      userId: user._id,
      token: jwt.sign(
        { userId: user._id },
        'RANDOM_TOKEN_SECRET',
        { expiresIn: '24h' }
      )
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// 2. CRUD UTILISATEURS 


// LISTER TOUS LES UTILISATEURS (GET /users)
router.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// VOIR UN UTILISATEUR PAR EMAIL *
router.get('/users/:email', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// MODIFIER UN UTILISATEUR (PUT /users/:email [cite: 92])
router.put('/users/:email', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' });

    if (req.body.username) user.username = req.body.username;
    if (req.body.email) user.email = req.body.email;
    if (req.body.password) {
       
        user.password = req.body.password; 
    }

    await user.save();
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// SUPPRIMER UN UTILISATEUR (DELETE /users/:email )
router.delete('/users/:email', async (req, res) => {
  try {
    const user = await User.findOneAndDelete({ email: req.params.email });
    if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' });
    res.status(200).json({ message: 'Utilisateur supprimé !' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;