const mongoose = require('mongoose');

const locationServiceSchema = new mongoose.Schema(
  {
    location: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Location',
      required: true,
      index: true,
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
      index: true,
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

// Prevent duplicate mappings
locationServiceSchema.index({ location: 1, service: 1 }, { unique: true });

module.exports = mongoose.model('LocationService', locationServiceSchema);
