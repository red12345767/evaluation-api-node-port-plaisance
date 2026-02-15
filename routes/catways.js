const express = require('express');
const router = express.Router();
const Catway = require('../models/catway');
const Reservation = require('../models/reservation'); 



// 1. AFFICHER TOUS les catways (GET /)
router.get('/', async (req, res) => {
  try {
    const catways = await Catway.find();
    res.status(200).json(catways);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. RECUPERER un catway par son ID (GET /:id)
router.get('/:id', async (req, res) => {
  try {
    const catway = await Catway.findById(req.params.id);
    if (!catway) {
       return res.status(404).json({ error: 'Catway non trouvé !' });
    }
    res.status(200).json(catway);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. MODIFIER un catway (PUT /:id)
router.put('/:id', async (req, res) => {
  try {
    const catway = await Catway.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!catway) {
      return res.status(404).json({ error: 'Catway non trouvé !' });
    }
    res.status(200).json(catway);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. SUPPRIMER un catway (DELETE /:id)
router.delete('/:id', async (req, res) => {
  try {
    const catway = await Catway.findByIdAndDelete(req.params.id);
    if (!catway) {
      return res.status(404).json({ error: 'Catway non trouvé !' });
    }
    res.status(200).json({ message: 'Catway supprimé avec succès !' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. CREER un nouveau catway (POST /)
router.post('/', async (req, res) => {
  try {
    const catway = new Catway(req.body);
    const savedCatway = await catway.save();
    res.status(201).json(savedCatway);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ROUTES RESERVATIONS (Nouvelles routes)


// 6. CRÉER une réservation pour un catway (POST /:id/reservations)
router.post('/:id/reservations', async (req, res) => {
  try {
    const catway = await Catway.findById(req.params.id);
    if (!catway) {
      return res.status(404).json({ error: 'Catway introuvable' });
    }
    // On force le catwayNumber pour qu'il corresponde à celui de l'URL
    const reservation = new Reservation({
      ...req.body,
      catwayNumber: catway.catwayNumber 
    });
    const savedReservation = await reservation.save();
    res.status(201).json(savedReservation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 7. AFFICHER toutes les réservations d'un catway (GET /:id/reservations)
router.get('/:id/reservations', async (req, res) => {
  try {
    const catway = await Catway.findById(req.params.id);
    if (!catway) {
      return res.status(404).json({ error: 'Catway introuvable' });
    }
    const reservations = await Reservation.find({ catwayNumber: catway.catwayNumber });
    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 8. RÉCUPÉRER une réservation spécifique (GET /:id/reservations/:idReservation)
router.get('/:id/reservations/:idReservation', async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.idReservation);
    if (!reservation) {
      return res.status(404).json({ error: 'Réservation introuvable' });
    }
    res.status(200).json(reservation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 9. MODIFIER une réservation (PUT /:id/reservations/:idReservation)
router.put('/:id/reservations/:idReservation', async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.idReservation, 
      req.body, 
      { new: true }
    );
    if (!reservation) {
      return res.status(404).json({ error: 'Réservation introuvable' });
    }
    res.status(200).json(reservation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 10. SUPPRIMER une réservation (DELETE /:id/reservations/:idReservation)
router.delete('/:id/reservations/:idReservation', async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(req.params.idReservation);
    if (!reservation) {
      return res.status(404).json({ error: 'Réservation introuvable' });
    }
    res.status(200).json({ message: 'Réservation supprimée !' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;