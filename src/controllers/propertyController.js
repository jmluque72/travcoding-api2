const Property = require('../models/Property');

// @desc    Get all properties
// @route   GET /api/properties
// @access  Public
const getProperties = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      countryCode, 
      cityName, 
      minRating, 
      maxRating,
      search 
    } = req.query;

    // Build query
    let query = {};
    
    if (countryCode) query.countryCode = countryCode;
    if (cityName) query.cityName = { $regex: cityName, $options: 'i' };
    if (minRating || maxRating) {
      query.starRating = {};
      if (minRating) query.starRating.$gte = parseInt(minRating);
      if (maxRating) query.starRating.$lte = parseInt(maxRating);
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { cityName: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } }
      ];
    }

    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      sort: { createdAt: -1 }
    };

    const properties = await Property.find(query)
      .limit(options.limit * 1)
      .skip((options.page - 1) * options.limit)
      .sort(options.sort);

    const total = await Property.countDocuments(query);

    res.json({
      properties,
      totalPages: Math.ceil(total / options.limit),
      currentPage: options.page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single property
// @route   GET /api/properties/:id
// @access  Public
const getProperty = async (req, res) => {
  try {
    const property = await Property.findOne({ propertyId: req.params.id });
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json(property);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create new property
// @route   POST /api/properties
// @access  Private
const createProperty = async (req, res) => {
  try {
    const propertyData = req.body;

    // Check if property already exists
    const existingProperty = await Property.findOne({ propertyId: propertyData.propertyId });
    if (existingProperty) {
      return res.status(400).json({ message: 'Property with this ID already exists' });
    }

    const property = new Property(propertyData);
    await property.save();

    res.status(201).json(property);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update property
// @route   PUT /api/properties/:id
// @access  Private
const updateProperty = async (req, res) => {
  try {
    const property = await Property.findOneAndUpdate(
      { propertyId: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json(property);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private
const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findOneAndDelete({ propertyId: req.params.id });

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json({ message: 'Property removed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get properties by location
// @route   GET /api/properties/location/:countryCode/:cityName
// @access  Public
const getPropertiesByLocation = async (req, res) => {
  try {
    const { countryCode, cityName } = req.params;
    const properties = await Property.findByLocation(countryCode, cityName);
    
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get properties by rating range
// @route   GET /api/properties/rating/:min/:max
// @access  Public
const getPropertiesByRating = async (req, res) => {
  try {
    const { min, max } = req.params;
    const properties = await Property.findByRating(parseInt(min), parseInt(max));
    
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Bulk create properties
// @route   POST /api/properties/bulk
// @access  Private
const bulkCreateProperties = async (req, res) => {
  try {
    const { properties } = req.body;

    if (!Array.isArray(properties)) {
      return res.status(400).json({ message: 'Properties must be an array' });
    }

    const results = [];
    const errors = [];

    for (const propertyData of properties) {
      try {
        // Check if property already exists
        const existingProperty = await Property.findOne({ propertyId: propertyData.propertyId });
        if (existingProperty) {
          errors.push({ propertyId: propertyData.propertyId, error: 'Property already exists' });
          continue;
        }

        const property = new Property(propertyData);
        await property.save();
        results.push(property);
      } catch (error) {
        errors.push({ propertyId: propertyData.propertyId, error: error.message });
      }
    }

    res.status(201).json({
      created: results.length,
      errors: errors.length,
      results,
      errors
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Bulk create properties from URL
// @route   POST /api/properties/bulk-url
// @access  Private
const bulkCreatePropertiesFromUrl = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ message: 'URL is required' });
    }

    // Validate URL format
    let parsedUrl;
    try {
      parsedUrl = new URL(url);
    } catch (error) {
      return res.status(400).json({ message: 'Invalid URL format' });
    }

    // Fetch data from URL
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'User-Agent': 'TravCoding-API/1.0',
        'Accept': 'application/json'
      },
      timeout: 30000 // 30 seconds timeout
    });

    if (!response.ok) {
      return res.status(400).json({ 
        message: `Failed to fetch data from URL. Status: ${response.status}` 
      });
    }

    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return res.status(400).json({ 
        message: 'URL must return JSON data' 
      });
    }

    const data = await response.json();

    // Handle different JSON structures
    let properties = [];
    if (Array.isArray(data)) {
      properties = data;
    } else if (data.properties && Array.isArray(data.properties)) {
      properties = data.properties;
    } else if (data.data && Array.isArray(data.data)) {
      properties = data.data;
    } else if (typeof data === 'object' && data.propertyId) {
      // Single property object
      properties = [data];
    } else {
      return res.status(400).json({ 
        message: 'Invalid JSON structure. Expected array of properties or object with properties/data field' 
      });
    }

    if (properties.length === 0) {
      return res.status(400).json({ 
        message: 'No properties found in the provided URL' 
      });
    }

    const results = [];
    const errors = [];

    for (const propertyData of properties) {
      try {
        // Validate required fields
        if (!propertyData.propertyId || !propertyData.name) {
          errors.push({ 
            propertyId: propertyData.propertyId || 'unknown', 
            error: 'Missing required fields (propertyId, name)' 
          });
          continue;
        }

        // Check if property already exists
        const existingProperty = await Property.findOne({ propertyId: propertyData.propertyId });
        if (existingProperty) {
          errors.push({ 
            propertyId: propertyData.propertyId, 
            error: 'Property already exists' 
          });
          continue;
        }

        const property = new Property(propertyData);
        await property.save();
        results.push(property);
      } catch (error) {
        errors.push({ 
          propertyId: propertyData.propertyId || 'unknown', 
          error: error.message 
        });
      }
    }

    res.status(201).json({
      message: `Successfully processed ${properties.length} properties`,
      created: results.length,
      errors: errors.length,
      results,
      errors
    });
  } catch (error) {
    console.error('Error in bulkCreatePropertiesFromUrl:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Get property statistics
// @route   GET /api/properties/stats
// @access  Public
const getPropertyStats = async (req, res) => {
  try {
    const stats = await Property.aggregate([
      {
        $group: {
          _id: null,
          totalProperties: { $sum: 1 },
          avgRating: { $avg: '$starRating' },
          avgReviews: { $avg: '$reviews' },
          countries: { $addToSet: '$countryCode' },
          cities: { $addToSet: '$cityName' }
        }
      },
      {
        $project: {
          _id: 0,
          totalProperties: 1,
          avgRating: { $round: ['$avgRating', 2] },
          avgReviews: { $round: ['$avgReviews', 2] },
          uniqueCountries: { $size: '$countries' },
          uniqueCities: { $size: '$cities' }
        }
      }
    ]);

    res.json(stats[0] || {
      totalProperties: 0,
      avgRating: 0,
      avgReviews: 0,
      uniqueCountries: 0,
      uniqueCities: 0
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get property amenities
// @route   GET /api/properties/:id/amenities
// @access  Public
const getPropertyAmenities = async (req, res) => {
  try {
    const property = await Property.findOne({ propertyId: req.params.id });
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json(property.amenities || []);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Add amenity to property
// @route   POST /api/properties/:id/amenities
// @access  Private
const addPropertyAmenity = async (req, res) => {
  try {
    const property = await Property.findOne({ propertyId: req.params.id });
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const amenityData = req.body;
    
    // Check if amenity already exists
    const existingAmenity = property.amenities.find(a => a.amenityId === amenityData.amenityId);
    if (existingAmenity) {
      return res.status(400).json({ message: 'Amenity already exists in this property' });
    }

    property.amenities.push(amenityData);
    await property.save();

    res.status(201).json(property.amenities[property.amenities.length - 1]);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update property amenity
// @route   PUT /api/properties/:id/amenities/:amenityId
// @access  Private
const updatePropertyAmenity = async (req, res) => {
  try {
    const property = await Property.findOne({ propertyId: req.params.id });
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const amenityIndex = property.amenities.findIndex(a => a.amenityId === req.params.amenityId);
    if (amenityIndex === -1) {
      return res.status(404).json({ message: 'Amenity not found' });
    }

    Object.assign(property.amenities[amenityIndex], req.body);
    await property.save();

    res.json(property.amenities[amenityIndex]);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete property amenity
// @route   DELETE /api/properties/:id/amenities/:amenityId
// @access  Private
const deletePropertyAmenity = async (req, res) => {
  try {
    const property = await Property.findOne({ propertyId: req.params.id });
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const amenityIndex = property.amenities.findIndex(a => a.amenityId === req.params.amenityId);
    if (amenityIndex === -1) {
      return res.status(404).json({ message: 'Amenity not found' });
    }

    property.amenities.splice(amenityIndex, 1);
    await property.save();

    res.json({ message: 'Amenity removed from property' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get property reviews
// @route   GET /api/properties/:id/reviews
// @access  Public
const getPropertyReviews = async (req, res) => {
  try {
    const property = await Property.findOne({ propertyId: req.params.id });
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json(property.detailedReviews || []);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Add review to property
// @route   POST /api/properties/:id/reviews
// @access  Private
const addPropertyReview = async (req, res) => {
  try {
    const property = await Property.findOne({ propertyId: req.params.id });
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const reviewData = req.body;
    
    // Check if review already exists
    const existingReview = property.detailedReviews.find(r => r.reviewId === reviewData.reviewId);
    if (existingReview) {
      return res.status(400).json({ message: 'Review already exists in this property' });
    }

    property.detailedReviews.push(reviewData);
    await property.save();

    res.status(201).json(property.detailedReviews[property.detailedReviews.length - 1]);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update property review
// @route   PUT /api/properties/:id/reviews/:reviewId
// @access  Private
const updatePropertyReview = async (req, res) => {
  try {
    const property = await Property.findOne({ propertyId: req.params.id });
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const reviewIndex = property.detailedReviews.findIndex(r => r.reviewId === req.params.reviewId);
    if (reviewIndex === -1) {
      return res.status(404).json({ message: 'Review not found' });
    }

    Object.assign(property.detailedReviews[reviewIndex], req.body);
    await property.save();

    res.json(property.detailedReviews[reviewIndex]);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete property review
// @route   DELETE /api/properties/:id/reviews/:reviewId
// @access  Private
const deletePropertyReview = async (req, res) => {
  try {
    const property = await Property.findOne({ propertyId: req.params.id });
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const reviewIndex = property.detailedReviews.findIndex(r => r.reviewId === req.params.reviewId);
    if (reviewIndex === -1) {
      return res.status(404).json({ message: 'Review not found' });
    }

    property.detailedReviews.splice(reviewIndex, 1);
    await property.save();

    res.json({ message: 'Review removed from property' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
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
};
