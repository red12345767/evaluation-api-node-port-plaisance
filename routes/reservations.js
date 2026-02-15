const express = require('express');
const router = express.Router();
const Reservation = require('../models/reservation');

// Route pour afficher TOUTES les réservations (GET /)
router.get('/', async (req, res) => {
  try {
    const reservations = await Reservation.find();
    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// 2. Route pour récupérer une réservation par son ID (GET /:id)
router.get('/:id', async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
       return res.status(404).json({ error: 'Réservation non trouvée !' });
    }
    res.status(200).json(reservation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// 3. Route pour créer une nouvelle réservation (POST /)
router.post('/', async (req, res) => {
  try {
    const reservation = new Reservation(req.body);
    const savedReservation = await reservation.save();
    res.status(201).json(savedReservation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Route pour supprimer une réservation (DELETE /:id)
router.delete('/:id', async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(req.params.id);
    
    if (!reservation) {
      return res.status(404).json({ error: 'Réservation non trouvée !' });
    }
    res.status(200).json({ message: 'Réservation supprimée avec succès !' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;