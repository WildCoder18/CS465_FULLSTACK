const express = require("express");
const router = express.Router();

const tripsController = require('../controllers/trips'); // correct file

// GET all trips + POST new trip
router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(tripsController.addTrip);

// GET a single trip by code + PUT to update
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(tripsController.tripsUpdateTrip); // 🔹 add PUT handler

module.exports = router;
