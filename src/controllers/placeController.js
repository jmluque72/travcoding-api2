const Place = require('../models/Place');
const Property = require('../models/Property');

// @desc    Get all places for an account
// @route   GET /api/places
// @access  Private
const getPlaces = async (req, res) => {
  try {
    const { accountId, page = 1, limit = 10, isActive } = req.query;

    if (!accountId) {
      return res.status(400).json({ message: 'accountId is required' });
    }

    // Build query
    let query = { accountId };
    
    if (isActive !== undefined) query.isActive = isActive === 'true';

    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      sort: { createdAt: -1 }
    };

    const places = await Place.find(query)
      .limit(options.limit * 1)
      .skip((options.page - 1) * options.limit)
      .sort(options.sort);

    const total = await Place.countDocuments(query);

    res.json({
      places,
      totalPages: Math.ceil(total / options.limit),
      currentPage: options.page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single place
// @route   GET /api/places/:id
// @access  Private
const getPlace = async (req, res) => {
  try {
    const place = await Place.findOne({ 
      placeId: req.params.id,
      accountId: req.query.accountId 
    });
    
    if (!place) {
      return res.status(404).json({ message: 'Place not found' });
    }

    res.json(place);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create new place
// @route   POST /api/places
// @access  Private
const createPlace = async (req, res) => {
  try {
    const placeData = req.body;

    if (!placeData.accountId) {
      return res.status(400).json({ message: 'accountId is required' });
    }

    // Check if place already exists for this account
    const existingPlace = await Place.findOne({ 
      placeId: placeData.placeId,
      accountId: placeData.accountId 
    });
    
    if (existingPlace) {
      return res.status(400).json({ message: 'Place with this ID already exists for this account' });
    }

    const place = new Place(placeData);
    await place.save();

    res.status(201).json(place);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update place
// @route   PUT /api/places/:id
// @access  Private
const updatePlace = async (req, res) => {
  try {
    const { accountId } = req.query;
    
    if (!accountId) {
      return res.status(400).json({ message: 'accountId is required' });
    }

    const place = await Place.findOneAndUpdate(
      { placeId: req.params.id, accountId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!place) {
      return res.status(404).json({ message: 'Place not found' });
    }

    res.json(place);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete place
// @route   DELETE /api/places/:id
// @access  Private
const deletePlace = async (req, res) => {
  try {
    const { accountId } = req.query;
    
    if (!accountId) {
      return res.status(400).json({ message: 'accountId is required' });
    }

    const place = await Place.findOneAndDelete({ 
      placeId: req.params.id,
      accountId 
    });

    if (!place) {
      return res.status(404).json({ message: 'Place not found' });
    }

    res.json({ message: 'Place deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Bulk create places
// @route   POST /api/places/bulk
// @access  Private
const bulkCreatePlaces = async (req, res) => {
  try {
    const { places, accountId } = req.body;

    if (!accountId) {
      return res.status(400).json({ message: 'accountId is required' });
    }

    if (!Array.isArray(places)) {
      return res.status(400).json({ message: 'places must be an array' });
    }

    // Add accountId to each place
    const placesWithAccountId = places.map(place => ({
      ...place,
      accountId
    }));

    // Check for duplicates
    const placeIds = placesWithAccountId.map(p => p.placeId);
    const existingPlaces = await Place.find({ 
      placeId: { $in: placeIds },
      accountId 
    });

    if (existingPlaces.length > 0) {
      return res.status(400).json({ 
        message: 'Some places already exist',
        existingPlaceIds: existingPlaces.map(p => p.placeId)
      });
    }

    const createdPlaces = await Place.insertMany(placesWithAccountId);

    res.status(201).json({
      message: `${createdPlaces.length} places created successfully`,
      places: createdPlaces
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get places by location
// @route   GET /api/places/location/:countryCode/:cityName
// @access  Private
const getPlacesByLocation = async (req, res) => {
  try {
    const { accountId } = req.query;
    const { countryCode, cityName } = req.params;

    if (!accountId) {
      return res.status(400).json({ message: 'accountId is required' });
    }

    const places = await Place.find({
      accountId,
      countryCode,
      cityName: { $regex: cityName, $options: 'i' },
      isActive: true
    }).sort({ name: 1 });

    res.json(places);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Calculate offers for a place
// @route   GET /api/places/:id/offers
// @access  Private
const calculateOffers = async (req, res) => {
  try {
    const { accountId, radius = 5, maxProperties = 10 } = req.query;
    const { id } = req.params;

    if (!accountId) {
      return res.status(400).json({ message: 'accountId is required' });
    }

    // Get the place
    const place = await Place.findOne({ 
      placeId: id,
      accountId 
    });

    if (!place) {
      return res.status(404).json({ message: 'Place not found' });
    }

    // Calculate nearby properties
    const radiusDegrees = radius / 111; // Approximate conversion from km to degrees

    const nearbyProperties = await Property.find({
      lat: { 
        $gte: place.lat - radiusDegrees, 
        $lte: place.lat + radiusDegrees 
      },
      lng: { 
        $gte: place.lng - radiusDegrees, 
        $lte: place.lng + radiusDegrees 
      }
    })
    .limit(parseInt(maxProperties))
    .sort({ starRating: -1, reviews: -1 });

    // Calculate distances and create offers
    const offers = nearbyProperties.map(property => {
      const distance = calculateDistance(
        place.lat, place.lng,
        property.lat, property.lng
      );

      return {
        property,
        distance: Math.round(distance * 100) / 100, // Round to 2 decimal places
        place: {
          placeId: place.placeId,
          name: place.name,
          category: place.category
        }
      };
    });

    // Sort by distance
    offers.sort((a, b) => a.distance - b.distance);

    res.json({
      place,
      offers,
      totalOffers: offers.length,
      searchRadius: radius,
      maxProperties
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get place statistics
// @route   GET /api/places/stats
// @access  Private
const getPlaceStats = async (req, res) => {
  try {
    const { accountId } = req.query;

    if (!accountId) {
      return res.status(400).json({ message: 'accountId is required' });
    }

    const stats = await Place.aggregate([
      { $match: { accountId } },
      {
        $group: {
          _id: null,
          totalPlaces: { $sum: 1 },
          activePlaces: { $sum: { $cond: ['$isActive', 1, 0] } },
          countries: { $addToSet: '$countryCode' },
          cities: { $addToSet: '$cityName' },
          categories: { $addToSet: '$category' }
        }
      },
      {
        $project: {
          _id: 0,
          totalPlaces: 1,
          activePlaces: 1,
          inactivePlaces: { $subtract: ['$totalPlaces', '$activePlaces'] },
          uniqueCountries: { $size: '$countries' },
          uniqueCities: { $size: '$cities' },
          categories: 1
        }
      }
    ]);

    const categoryStats = await Place.aggregate([
      { $match: { accountId } },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
    ]);

    const locationStats = await Place.aggregate([
      { $match: { accountId } },
      {
        $group: {
          _id: { countryCode: '$countryCode', cityName: '$cityName' },
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      overview: stats[0] || {
        totalPlaces: 0,
        activePlaces: 0,
        inactivePlaces: 0,
        uniqueCountries: 0,
        uniqueCities: 0,
        categories: []
      },
      byCategory: categoryStats,
      byLocation: locationStats
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Helper function to calculate distance between two points
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; // Distance in kilometers
}

module.exports = {
  getPlaces,
  getPlace,
  createPlace,
  updatePlace,
  deletePlace,
  bulkCreatePlaces,
  getPlacesByLocation,
  calculateOffers,
  getPlaceStats
};
