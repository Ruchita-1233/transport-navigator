const mongoose = require('mongoose');

const SERVICE_TYPES = [
  'bus',
  'metro',
  'rail',
  'ferry',
  'taxi',
  'ride_share',
  'paratransit',
  'other',
];

const serviceSchema = new mongoose.Schema(
  {
    service_name: {
      type: String,
      required: [true, 'Service name is required'],
      trim: true,
      index: true,
    },
    service_type: {
      type: String,
      enum: SERVICE_TYPES,
      required: [true, 'Service type is required'],
      index: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    availability_status: {
      type: String,
      enum: ['active', 'inactive', 'limited', 'maintenance'],
      default: 'active',
      index: true,
    },
    contact_phone: {
      type: String,
      trim: true,
      default: '',
    },
    contact_email: {
      type: String,
      trim: true,
      default: '',
    },
    booking_url: {
      type: String,
      trim: true,
      default: '',
    },
    accessibility_features: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

serviceSchema.index({ service_name: 'text', description: 'text' });

module.exports = mongoose.model('Service', serviceSchema);
