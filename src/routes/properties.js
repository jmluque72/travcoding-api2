const express = require('express');
const router = express.Router();
const {
  getProperties,
  getProperty,
  createProperty,
  updateProperty,
  deleteProperty,
  getPropertiesByLocation,
  getPropertiesByRating,
  bulkCreateProperties,
  bulkCreatePropertiesFromUrl,
  getPropertyStats
} = require('../controllers/propertyController');

// Public routes
router.get('/', getProperties);
router.get('/stats', getPropertyStats);
router.get('/location/:countryCode/:cityName', getPropertiesByLocation);
router.get('/rating/:min/:max', getPropertiesByRating);
router.get('/:id', getProperty);

// Protected routes (require authentication)
router.post('/', createProperty);
router.post('/bulk', bulkCreateProperties);
router.post('/bulk-url', bulkCreatePropertiesFromUrl);
router.put('/:id', updateProperty);
router.delete('/:id', deleteProperty);

module.exports = router;
