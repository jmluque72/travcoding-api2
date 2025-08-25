const AWS = require('aws-sdk');
const multer = require('multer');
const multerS3 = require('multer-s3');
const Property = require('../models/Property');

// Configure AWS
AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION || 'us-east-1'
});

const s3 = new AWS.S3();

// Configure multer for S3 upload
const upload = multer({
  storage: multerS3({
    s3: s3,
    bucket: process.env.AWS_S3_BUCKET || 'travcoding-hotel-resources',
    acl: 'public-read',
    metadata: function (req, file, cb) {
      cb(null, { fieldName: file.fieldname });
    },
    key: function (req, file, cb) {
      const propertyId = req.params.propertyId || 'general';
      const timestamp = Date.now();
      const fileName = `${propertyId}/${timestamp}-${file.originalname}`;
      cb(null, fileName);
    }
  }),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    // Accept only image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// @desc    Upload image to S3
// @route   POST /api/properties/:propertyId/images/upload
// @access  Private
const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const propertyId = req.params.propertyId;
    const imageData = {
      name: req.body.name || req.file.originalname,
      url: req.file.location,
      heroImage: req.body.heroImage === 'true',
      width: req.body.width || '350'
    };

    // Add image to property
    const property = await Property.findOne({ propertyId: parseInt(propertyId) });
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Add to property images
    if (!property.details) {
      property.details = {};
    }
    if (!property.details.images) {
      property.details.images = [];
    }
    property.details.images.push(imageData);

    await property.save();

    res.status(201).json({
      message: 'Image uploaded successfully',
      image: imageData
    });
  } catch (error) {
    console.error('Error uploading image:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get property images
// @route   GET /api/properties/:propertyId/images
// @access  Public
const getPropertyImages = async (req, res) => {
  try {
    const propertyId = req.params.propertyId;
    const property = await Property.findOne({ propertyId: parseInt(propertyId) });
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const images = property.details?.images || [];
    res.json(images);
  } catch (error) {
    console.error('Error getting property images:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update image
// @route   PUT /api/properties/:propertyId/images/:imageIndex
// @access  Private
const updateImage = async (req, res) => {
  try {
    const { propertyId, imageIndex } = req.params;
    const { name, heroImage, width } = req.body;

    const property = await Property.findOne({ propertyId: parseInt(propertyId) });
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (!property.details?.images || !property.details.images[imageIndex]) {
      return res.status(404).json({ message: 'Image not found' });
    }

    // Update image data
    if (name !== undefined) property.details.images[imageIndex].name = name;
    if (heroImage !== undefined) property.details.images[imageIndex].heroImage = heroImage;
    if (width !== undefined) property.details.images[imageIndex].width = width;

    await property.save();

    res.json({
      message: 'Image updated successfully',
      image: property.details.images[imageIndex]
    });
  } catch (error) {
    console.error('Error updating image:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete image
// @route   DELETE /api/properties/:propertyId/images/:imageIndex
// @access  Private
const deleteImage = async (req, res) => {
  try {
    const { propertyId, imageIndex } = req.params;

    const property = await Property.findOne({ propertyId: parseInt(propertyId) });
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (!property.details?.images || !property.details.images[imageIndex]) {
      return res.status(404).json({ message: 'Image not found' });
    }

    const imageToDelete = property.details.images[imageIndex];

    // Delete from S3
    try {
      const key = imageToDelete.url.split('.com/')[1]; // Extract key from URL
      await s3.deleteObject({
        Bucket: process.env.AWS_S3_BUCKET || 'travcoding-hotel-resources',
        Key: key
      }).promise();
    } catch (s3Error) {
      console.error('Error deleting from S3:', s3Error);
      // Continue with database deletion even if S3 fails
    }

    // Remove from property
    property.details.images.splice(imageIndex, 1);
    await property.save();

    res.json({ message: 'Image deleted successfully' });
  } catch (error) {
    console.error('Error deleting image:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Reorder images
// @route   PUT /api/properties/:propertyId/images/reorder
// @access  Private
const reorderImages = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const { imageOrder } = req.body; // Array of image indices in new order

    const property = await Property.findOne({ propertyId: parseInt(propertyId) });
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (!property.details?.images) {
      return res.status(404).json({ message: 'No images found' });
    }

    // Reorder images based on provided order
    const reorderedImages = imageOrder.map(index => property.details.images[index]);
    property.details.images = reorderedImages;

    await property.save();

    res.json({
      message: 'Images reordered successfully',
      images: property.details.images
    });
  } catch (error) {
    console.error('Error reordering images:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  upload,
  uploadImage,
  getPropertyImages,
  updateImage,
  deleteImage,
  reorderImages
};

