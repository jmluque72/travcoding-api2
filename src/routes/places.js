const express = require('express');
const router = express.Router();
const {
  getPlaces,
  getPlace,
  createPlace,
  updatePlace,
  deletePlace,
  bulkCreatePlaces,
  getPlacesByLocation,
  calculateOffers,
  getPlaceStats
} = require('../controllers/placeController');

// All routes require accountId as query parameter
// GET /api/places?accountId=uuid
router.get('/', getPlaces);

// GET /api/places/stats?accountId=uuid
router.get('/stats', getPlaceStats);

// GET /api/places/location/:countryCode/:cityName?accountId=uuid
router.get('/location/:countryCode/:cityName', getPlacesByLocation);

// GET /api/places/:id?accountId=uuid
router.get('/:id', getPlace);

// GET /api/places/:id/offers?accountId=uuid&radius=5&maxProperties=10
router.get('/:id/offers', calculateOffers);

// POST /api/places (requires accountId in body)
router.post('/', createPlace);

// POST /api/places/bulk (requires accountId and places array in body)
router.post('/bulk', bulkCreatePlaces);

// PUT /api/places/:id?accountId=uuid
router.put('/:id', updatePlace);

// DELETE /api/places/:id?accountId=uuid
router.delete('/:id', deletePlace);

module.exports = router;
