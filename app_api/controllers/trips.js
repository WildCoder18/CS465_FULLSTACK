const Trip = require('../models/travlr'); // Use the exported model directly

// GET: /trips - list all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({}); // no filter, get all
        if (!trips || trips.length === 0) {
            return res.status(404).json({ message: 'No trips found' });
        }
        return res.status(200).json(trips);
    } catch (err) {
        return res.status(500).json({ message: 'Error fetching trips', error: err.message });
    }
};

// GET: /trips/:tripCode - find a single trip by its code
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Trip.findOne({ code: req.params.tripCode }); // filter by code
        if (!trip) {
            return res.status(404).json({ message: 'Trip not found' });
        }
        return res.status(200).json(trip); // return the trip as JSON
    } catch (err) {
        return res.status(500).json({ message: 'Error fetching trip', error: err.message });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};