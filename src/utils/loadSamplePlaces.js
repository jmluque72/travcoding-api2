const mongoose = require('mongoose');
const Place = require('../models/Place');

// Sample places data - Only PlaceIds (numeric)
const samplePlaces = [
  {
    placeId: 1001,
    accountId: '550e8400-e29b-41d4-a716-446655440000',
    isActive: true
  },
  {
    placeId: 1002,
    accountId: '550e8400-e29b-41d4-a716-446655440000',
    isActive: true
  },
  {
    placeId: 1003,
    accountId: '550e8400-e29b-41d4-a716-446655440000',
    isActive: true
  },
  {
    placeId: 1004,
    accountId: '550e8400-e29b-41d4-a716-446655440000',
    isActive: true
  },
  {
    placeId: 1005,
    accountId: '550e8400-e29b-41d4-a716-446655440000',
    isActive: true
  }
];

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/travcoding');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

// Load sample places
const loadSamplePlaces = async () => {
  try {
    await connectDB();

    // Clear existing places for this account
    await Place.deleteMany({ accountId: '550e8400-e29b-41d4-a716-446655440000' });
    console.log('Cleared existing places for sample account');

    // Insert sample places
    const places = await Place.insertMany(samplePlaces);
    console.log(`✅ Successfully loaded ${places.length} sample places`);

    // Display summary
    console.log('\n📊 Sample Places Summary:');
    places.forEach(place => {
      console.log(`- Place ID: ${place.placeId} (Active: ${place.isActive})`);
    });

    console.log('\n🔗 Test the API with:');
    console.log(`GET /api/places?accountId=550e8400-e29b-41d4-a716-446655440000`);
    console.log(`GET /api/places/stats?accountId=550e8400-e29b-41d4-a716-446655440000`);
    console.log(`GET /api/places/1001/offers?accountId=550e8400-e29b-41d4-a716-446655440000`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error loading sample places:', error);
    process.exit(1);
  }
};

// Run the script
loadSamplePlaces();
