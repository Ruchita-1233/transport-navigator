/**
 * Seed script — populates the DB with realistic Indian city locations,
 * accessible transit services, and their mappings.
 *
 * Usage: node scripts/seed.js
 */
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Location = require('../models/Location');
const Service = require('../models/Service');
const LocationService = require('../models/LocationService');
const logger = require('../utils/logger');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/accessibility_navigator';

// ─── Seed Data ─────────────────────────────────────────────────────────────────

const locationData = [
  {
    name: 'Kempegowda Bus Station',
    city: 'Bangalore',
    state: 'Karnataka',
    coordinates: { lat: 12.9779, lng: 77.5724 },
    description: 'Main central bus terminal in Bangalore with multiple accessibility provisions.',
  },
  {
    name: 'MG Road Metro Station',
    city: 'Bangalore',
    state: 'Karnataka',
    coordinates: { lat: 12.9752, lng: 77.6094 },
    description: 'Key Namma Metro station on the Purple Line with full wheelchair access.',
  },
  {
    name: 'Indiranagar Metro Station',
    city: 'Bangalore',
    state: 'Karnataka',
    coordinates: { lat: 12.9784, lng: 77.6408 },
    description: 'Busy metro station in East Bangalore with elevator and ramp access.',
  },
  {
    name: 'Chennai Central Railway Station',
    city: 'Chennai',
    state: 'Tamil Nadu',
    coordinates: { lat: 13.0827, lng: 80.2707 },
    description: 'Major rail hub in Chennai with dedicated accessible coaches and ramps.',
  },
  {
    name: 'Koyambedu Bus Terminus',
    city: 'Chennai',
    state: 'Tamil Nadu',
    coordinates: { lat: 13.0695, lng: 80.1923 },
    description: 'Largest bus terminus in Tamil Nadu with accessibility-friendly platforms.',
  },
  {
    name: 'Hyderabad Jubilee Bus Station',
    city: 'Hyderabad',
    state: 'Telangana',
    coordinates: { lat: 17.4474, lng: 78.4736 },
    description: 'Central bus station in Hyderabad with low-floor bus services.',
  },
  {
    name: 'Ameerpet Metro Station',
    city: 'Hyderabad',
    state: 'Telangana',
    coordinates: { lat: 17.4337, lng: 78.4481 },
    description: 'Hyderabad Metro interchange station with barrier-free access.',
  },
  {
    name: 'Dadar Railway Station',
    city: 'Mumbai',
    state: 'Maharashtra',
    coordinates: { lat: 19.0219, lng: 72.8422 },
    description: 'High-traffic Mumbai station with accessible Western and Central Railway lines.',
  },
  {
    name: 'Andheri Metro Station',
    city: 'Mumbai',
    state: 'Maharashtra',
    coordinates: { lat: 19.1197, lng: 72.8468 },
    description: 'Mumbai Metro Line 1 station with elevators and tactile paving.',
  },
  {
    name: 'Delhi ISBT Kashmere Gate',
    city: 'Delhi',
    state: 'Delhi',
    coordinates: { lat: 28.6701, lng: 77.2277 },
    description: 'Inter-state bus terminal with DTC low-floor accessible buses.',
  },
  {
    name: 'Rajiv Chowk Metro Station',
    city: 'Delhi',
    state: 'Delhi',
    coordinates: { lat: 28.6329, lng: 77.2195 },
    description: 'Busiest Delhi Metro station with comprehensive accessibility features.',
  },
  {
    name: 'Kolkata Esplanade Bus Stand',
    city: 'Kolkata',
    state: 'West Bengal',
    coordinates: { lat: 22.5705, lng: 88.3533 },
    description: 'Central Kolkata bus hub connected to the accessible Metro network.',
  },
];

const serviceData = [
  {
    service_name: 'BMTC Low-Floor Accessible Bus',
    service_type: 'bus',
    description:
      'Bangalore Metropolitan Transport Corporation low-floor buses equipped with ramps, audio announcements, and reserved seating for passengers with disabilities.',
    availability_status: 'active',
    contact_phone: '080-22253311',
    contact_email: 'helpdesk@bmtcinfo.com',
    booking_url: 'https://bmtcwebportal.prasara.net',
    accessibility_features: ['wheelchair_ramp', 'audio_announcements', 'priority_seating', 'visual_displays'],
  },
  {
    service_name: 'Namma Metro Accessible Service',
    service_type: 'metro',
    description:
      'Bangalore Metro Rail Corporation (BMRCL) offers elevators, tactile flooring, accessible ticket machines, and audio guidance at all stations.',
    availability_status: 'active',
    contact_phone: '080-49009009',
    contact_email: 'customercare@bmrc.co.in',
    booking_url: 'https://english.bmrc.co.in',
    accessibility_features: ['elevator', 'tactile_flooring', 'accessible_ticketing', 'audio_guidance', 'wheelchair_spaces'],
  },
  {
    service_name: 'Uber Accessibility (WAV)',
    service_type: 'ride_share',
    description:
      'Wheelchair-accessible vehicle (WAV) rides available via the Uber app. Drivers are trained to assist passengers with mobility impairments.',
    availability_status: 'active',
    contact_phone: '1800-123-8294',
    contact_email: 'accessibility@uber.com',
    booking_url: 'https://www.uber.com/in/en/ride/wheelchair-accessible/',
    accessibility_features: ['wheelchair_accessible_vehicle', 'trained_drivers', 'in_app_booking'],
  },
  {
    service_name: 'TNSTC Accessible Bus Service',
    service_type: 'bus',
    description:
      'Tamil Nadu State Transport Corporation accessible bus routes with low-floor entries and designated spaces for wheelchair users on select routes.',
    availability_status: 'active',
    contact_phone: '044-24794133',
    contact_email: 'info@tnstc.in',
    booking_url: 'https://www.tnstc.in',
    accessibility_features: ['low_floor_entry', 'wheelchair_space', 'priority_seating'],
  },
  {
    service_name: 'Chennai Metro Barrier-Free Access',
    service_type: 'metro',
    description:
      'Chennai Metro Rail provides lifts, ramps, accessible toilets, and braille signage at all stations for passengers with disabilities.',
    availability_status: 'active',
    contact_phone: '044-44044044',
    contact_email: 'feedback@chennaimetrorail.org',
    booking_url: 'https://chennaimetrorail.org',
    accessibility_features: ['elevator', 'ramp', 'accessible_toilet', 'braille_signage', 'audio_announcements'],
  },
  {
    service_name: 'Hyderabad Metro Accessibility',
    service_type: 'metro',
    description:
      'L&T Metro Rail Hyderabad features tactile tiles, elevators, accessible gates, and reserved coaches for passengers with disabilities.',
    availability_status: 'active',
    contact_phone: '040-23400000',
    contact_email: 'customercare@ltmetro.com',
    booking_url: 'https://www.ltmetro.com',
    accessibility_features: ['tactile_tiles', 'elevator', 'accessible_gates', 'reserved_coaches'],
  },
  {
    service_name: 'TSRTC Low-Floor City Bus',
    service_type: 'bus',
    description:
      'Telangana State Road Transport Corporation operates low-floor buses with ramps on select city routes in Hyderabad.',
    availability_status: 'active',
    contact_phone: '040-23450033',
    contact_email: 'helpdesk@tsrtc.telangana.gov.in',
    booking_url: 'https://www.tsrtconline.in',
    accessibility_features: ['low_floor_entry', 'ramp', 'priority_seating'],
  },
  {
    service_name: 'Mumbai Metro Accessible Service',
    service_type: 'metro',
    description:
      'Mumbai Metro (Lines 1, 2A, 7) provides elevators, tactile strips, and accessible toilets. Assistance available at staffed stations.',
    availability_status: 'active',
    contact_phone: '022-69071000',
    contact_email: 'customercare@mmrcl.com',
    booking_url: 'https://www.mmrcl.com',
    accessibility_features: ['elevator', 'tactile_strips', 'accessible_toilet', 'staff_assistance'],
  },
  {
    service_name: 'BEST Accessible Bus Mumbai',
    service_type: 'bus',
    description:
      'BEST Undertaking runs low-floor air-conditioned buses with wheelchair ramps and reserved seating on major Mumbai routes.',
    availability_status: 'active',
    contact_phone: '022-24943000',
    contact_email: 'complaints@bestundertaking.com',
    booking_url: 'https://www.bestundertaking.com',
    accessibility_features: ['low_floor_entry', 'wheelchair_ramp', 'reserved_seating', 'air_conditioned'],
  },
  {
    service_name: 'Delhi Metro Accessibility',
    service_type: 'metro',
    description:
      'DMRC offers lifts at all stations, accessible coaches, tactile paths, audio announcements, and a dedicated helpline for passengers with disabilities.',
    availability_status: 'active',
    contact_phone: '011-23417910',
    contact_email: 'feedback@dmrc.org',
    booking_url: 'https://www.delhimetrorail.com',
    accessibility_features: ['elevator', 'accessible_coaches', 'tactile_paths', 'audio_announcements', 'helpline'],
  },
  {
    service_name: 'DTC Low-Floor Bus Delhi',
    service_type: 'bus',
    description:
      'Delhi Transport Corporation operates low-floor buses with ramps across 3,000+ routes with kneeling feature for easy boarding.',
    availability_status: 'active',
    contact_phone: '011-23386609',
    contact_email: 'dtcdelhi@nic.in',
    booking_url: 'https://dtc.nic.in',
    accessibility_features: ['low_floor_entry', 'kneeling_bus', 'wheelchair_ramp', 'reserved_seating'],
  },
  {
    service_name: 'Kolkata Metro Disability Access',
    service_type: 'metro',
    description:
      'Kolkata Metro provides ramps, lifts (at select stations), accessible gates, and concessional fares for passengers with disabilities.',
    availability_status: 'limited',
    contact_phone: '033-22436660',
    contact_email: 'kolkatametro@railnet.gov.in',
    booking_url: 'https://www.mtp.indianrailways.gov.in',
    accessibility_features: ['ramp', 'elevator_select_stations', 'concessional_fare', 'accessible_gates'],
  },
  {
    service_name: 'Indian Railways Divyaang Concession',
    service_type: 'rail',
    description:
      'Indian Railways offers reserved coaches, battery-operated vehicles at stations, concessional fares, and wheelchair assistance for Divyaang (disabled) passengers.',
    availability_status: 'active',
    contact_phone: '139',
    contact_email: 'care@irctc.co.in',
    booking_url: 'https://www.irctc.co.in',
    accessibility_features: ['reserved_coach', 'wheelchair_assistance', 'concessional_fare', 'battery_vehicle', 'accessible_toilet'],
  },
  {
    service_name: 'Ola Share Accessibility',
    service_type: 'ride_share',
    description:
      'Ola Accessibility initiative provides trained drivers and modified vehicles to assist passengers with disabilities across major Indian cities.',
    availability_status: 'active',
    contact_phone: '033-66555555',
    contact_email: 'support@olacabs.com',
    booking_url: 'https://www.olacabs.com',
    accessibility_features: ['trained_drivers', 'app_booking', 'in_app_assistance_request'],
  },
];

// Location → Service mapping (location index → [service indices])
const mappings = [
  { locationIdx: 0, serviceIndices: [0, 1, 2] },      // Kempegowda: BMTC, Namma Metro, Uber
  { locationIdx: 1, serviceIndices: [1, 2, 13] },     // MG Road Metro: Namma Metro, Uber, Ola
  { locationIdx: 2, serviceIndices: [1, 2] },          // Indiranagar Metro: Namma Metro, Uber
  { locationIdx: 3, serviceIndices: [12, 13] },        // Chennai Central: Indian Railways, Ola
  { locationIdx: 4, serviceIndices: [3, 4, 2] },       // Koyambedu: TNSTC, Chennai Metro, Uber
  { locationIdx: 5, serviceIndices: [6, 5, 2] },       // Hyderabad Jubilee: TSRTC, Hyd Metro, Uber
  { locationIdx: 6, serviceIndices: [5, 6, 13] },      // Ameerpet Metro: Hyd Metro, TSRTC, Ola
  { locationIdx: 7, serviceIndices: [7, 8, 2] },       // Dadar: Mumbai Metro, BEST, Uber
  { locationIdx: 8, serviceIndices: [7, 8] },           // Andheri Metro: Mumbai Metro, BEST
  { locationIdx: 9, serviceIndices: [9, 10, 2] },      // Delhi ISBT: Delhi Metro, DTC, Uber
  { locationIdx: 10, serviceIndices: [9, 10, 13] },    // Rajiv Chowk: Delhi Metro, DTC, Ola
  { locationIdx: 11, serviceIndices: [11, 12, 13] },   // Kolkata: Kolkata Metro, Indian Railways, Ola
];

// ─── Seed Function ─────────────────────────────────────────────────────────────

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    logger.info('Connected to MongoDB for seeding');

    // Clear existing data
    await LocationService.deleteMany({});
    await Location.deleteMany({});
    await Service.deleteMany({});
    logger.info('Cleared existing data');

    // Insert locations
    const locations = await Location.insertMany(locationData);
    logger.info(`Inserted ${locations.length} locations`);

    // Insert services
    const services = await Service.insertMany(serviceData);
    logger.info(`Inserted ${services.length} services`);

    // Create mappings
    const mappingDocs = mappings.flatMap(({ locationIdx, serviceIndices }) =>
      serviceIndices.map((serviceIdx) => ({
        location: locations[locationIdx]._id,
        service: services[serviceIdx]._id,
      }))
    );

    await LocationService.insertMany(mappingDocs);
    logger.info(`Inserted ${mappingDocs.length} location-service mappings`);

    logger.info('✅ Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    logger.error(`Seeding failed: ${err.message}`);
    process.exit(1);
  }
};

seed();
