const mongoose = require('mongoose');

// Amenity Schema
const amenitySchema = new mongoose.Schema({
  categoryName: { type: String, required: true },
  amenityName: { type: String, required: true },
  amenityId: { type: String, required: true },
  description: { type: String, default: '' },
  icon: { type: String, default: '' },
  isActive: { type: Boolean, default: true }
});

// Review Schema
const reviewSchema = new mongoose.Schema({
  reviewId: { type: String, required: true },
  guestName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  title: { type: String, required: true },
  content: { type: String, required: true },
  reviewDate: { type: Date, required: true },
  language: { type: String, default: 'en' },
  verified: { type: Boolean, default: false },
  helpful: { type: Number, default: 0 },
  categories: {
    cleanliness: { type: Number, min: 1, max: 5 },
    service: { type: Number, min: 1, max: 5 },
    comfort: { type: Number, min: 1, max: 5 },
    condition: { type: Number, min: 1, max: 5 },
    neighborhood: { type: Number, min: 1, max: 5 },
    amenities: { type: Number, min: 1, max: 5 }
  },
  tags: [String],
  isActive: { type: Boolean, default: true }
});

// Check-in Schema
const checkinSchema = new mongoose.Schema({
  beginTime: String,
  endTime: String,
  instructions: String,
  specialInstructions: String,
  minAge: Number
});

// Check-out Schema
const checkoutSchema = new mongoose.Schema({
  time: String
});

// Descriptions Schema
const descriptionsSchema = new mongoose.Schema({
  amenities: String,
  businessAmenities: String,
  rooms: String,
  attractions: String,
  location: String,
  headline: String,
  importantInformation: [String],
  distances: [String]
});

// Policies Schema
const policiesSchema = new mongoose.Schema({
  knowBeforeYouGo: String,
  policyRestrictions: [String]
});

// Guest Ratings Schema
const guestRatingsSchema = new mongoose.Schema({
  count: Number,
  overall: String,
  cleanliness: String,
  service: String,
  comfort: String,
  condition: String,
  neighborhood: String,
  amenities: String,
  recommendationPercent: String
});

// Fees Schema
const feesSchema = new mongoose.Schema({
  mandatory: String,
  optional: String
});

// Chain Schema
const chainSchema = new mongoose.Schema({
  id: String,
  name: String
});

// Brand Schema
const brandSchema = new mongoose.Schema({
  id: String,
  name: String
});

// Payment Type Schema
const paymentTypeSchema = new mongoose.Schema({
  id: Number,
  name: String
});

// On-Site Payments Schema
const onSitePaymentsSchema = new mongoose.Schema({
  currency: String,
  types: [paymentTypeSchema]
});

// Image Schema
const imageSchema = new mongoose.Schema({
  name: String,
  url: String,
  heroImage: Boolean,
  width: String
});

// Room Schema
const roomSchema = new mongoose.Schema({
  propertyRoomId: Number,
  roomId: String,
  name: String,
  description: String,
  images: [imageSchema],
  amenities: [amenitySchema],
  bedTypes: [String],
  outdoorLivingSpaceInfo: [String],
  kitchenInfo: [String],
  accessibilities: [String]
});

// Details Schema
const detailsSchema = new mongoose.Schema({
  checkin: checkinSchema,
  checkout: checkoutSchema,
  descriptions: descriptionsSchema,
  policies: policiesSchema,
  guestRatings: guestRatingsSchema,
  fees: feesSchema,
  chain: chainSchema,
  brand: brandSchema,
  onSitePayments: onSitePaymentsSchema,
  languages: [String],
  statistics: [String],
  recreationalActivities: [String],
  airports: [String],
  activities: [String],
  transportation: [String],
  images: [imageSchema]
});

// Main Property Schema
const propertySchema = new mongoose.Schema({
  propertyId: {
    type: Number,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  countryCode: {
    type: String,
    required: true
  },
  cityName: {
    type: String,
    required: true
  },
  lat: {
    type: Number,
    required: true
  },
  lng: {
    type: Number,
    required: true
  },
  zipCode: String,
  starRating: {
    type: Number,
    min: 1,
    max: 5
  },
  phone: String,
  address: String,
  reviews: {
    type: Number,
    min: 0,
    max: 5
  },
  reviewsCount: Number,
  thumb: String,
  amenities: [amenitySchema],
  details: detailsSchema,
  rooms: [roomSchema],
  detailedReviews: [reviewSchema],
  direct: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes for better query performance
propertySchema.index({ propertyId: 1 });
propertySchema.index({ countryCode: 1, cityName: 1 });
propertySchema.index({ lat: 1, lng: 1 });
propertySchema.index({ starRating: 1 });
propertySchema.index({ reviews: 1 });

// Virtual for full address
propertySchema.virtual('fullAddress').get(function() {
  return `${this.address}, ${this.cityName}, ${this.countryCode}`;
});

// Method to get basic info
propertySchema.methods.getBasicInfo = function() {
  return {
    propertyId: this.propertyId,
    name: this.name,
    cityName: this.cityName,
    countryCode: this.countryCode,
    starRating: this.starRating,
    reviews: this.reviews,
    reviewsCount: this.reviewsCount,
    thumb: this.thumb
  };
};

// Static method to find by location
propertySchema.statics.findByLocation = function(countryCode, cityName) {
  return this.find({ countryCode, cityName });
};

// Static method to find by rating range
propertySchema.statics.findByRating = function(minRating, maxRating) {
  return this.find({
    starRating: { $gte: minRating, $lte: maxRating }
  });
};

const Property = mongoose.model('Property', propertySchema);

module.exports = Property;
