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
  getPropertyStats,
  getPropertyAmenities,
  addPropertyAmenity,
  updatePropertyAmenity,
  deletePropertyAmenity,
  getPropertyReviews,
  addPropertyReview,
  updatePropertyReview,
  deletePropertyReview
} = require('../controllers/propertyController');

const {
  upload,
  uploadImage,
  getPropertyImages,
  updateImage,
  deleteImage,
  reorderImages
} = require('../controllers/imageController');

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

// Property Amenities routes
router.get('/:id/amenities', getPropertyAmenities);
router.post('/:id/amenities', addPropertyAmenity);
router.put('/:id/amenities/:amenityId', updatePropertyAmenity);
router.delete('/:id/amenities/:amenityId', deletePropertyAmenity);

// Property Reviews routes
router.get('/:id/reviews', getPropertyReviews);
router.post('/:id/reviews', addPropertyReview);
router.put('/:id/reviews/:reviewId', updatePropertyReview);
router.delete('/:id/reviews/:reviewId', deletePropertyReview);

// Property Images routes
router.get('/:propertyId/images', getPropertyImages);
router.post('/:propertyId/images/upload', upload.single('image'), uploadImage);
router.put('/:propertyId/images/:imageIndex', updateImage);
router.delete('/:propertyId/images/:imageIndex', deleteImage);
router.put('/:propertyId/images/reorder', reorderImages);

module.exports = router;
