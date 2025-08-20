const mongoose = require('mongoose');

const placeSchema = new mongoose.Schema({
  placeId: {
    type: Number,
    required: true,
    unique: true
  },
  accountId: {
    type: String,
    required: true,
    index: true // For efficient queries by accountId
  },
  isActive: {
    type: Boolean,
    default: true
  },
  metadata: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  }
}, {
  timestamps: true
});

// Compound index for efficient queries
placeSchema.index({ accountId: 1, placeId: 1 }, { unique: true });

module.exports = mongoose.model('Place', placeSchema);
