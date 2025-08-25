const mongoose = require('mongoose');
require('dotenv').config();

const Amenity = require('../models/Amenity');

// Sample amenities data
const sampleAmenities = [
  // General amenities
  {
    amenityId: '2070',
    categoryName: 'general',
    amenityName: 'Servicio de tintorería/lavandería',
    description: 'Servicio de lavandería y tintorería disponible',
    icon: 'laundry',
    isActive: true
  },
  {
    amenityId: '56',
    categoryName: 'general',
    amenityName: 'Transporte al aeropuerto (de pago)',
    description: 'Servicio de transporte al aeropuerto con costo adicional',
    icon: 'airport-shuttle',
    isActive: true
  },
  {
    amenityId: '4010',
    categoryName: 'general',
    amenityName: 'Recogida en la estación de ferrocarril (de pago)',
    description: 'Servicio de recogida en estación de tren con costo adicional',
    icon: 'train',
    isActive: true
  },
  {
    amenityId: '1073744740',
    categoryName: 'accessibility',
    amenityName: 'Accesible en silla de ruedas: no',
    description: 'El establecimiento no es accesible para sillas de ruedas',
    icon: 'wheelchair',
    isActive: true
  },
  {
    amenityId: '3761',
    categoryName: 'general',
    amenityName: 'Aparcamiento (plazas limitadas)',
    description: 'Estacionamiento disponible con plazas limitadas',
    icon: 'parking',
    isActive: true
  },
  {
    amenityId: '4003',
    categoryName: 'general',
    amenityName: 'Consigna de equipaje',
    description: 'Servicio de consigna para guardar equipaje',
    icon: 'luggage',
    isActive: true
  },
  {
    amenityId: '2067',
    categoryName: 'general',
    amenityName: 'Check-out rápido',
    description: 'Proceso de salida expedito',
    icon: 'checkout',
    isActive: true
  },
  {
    amenityId: '2353',
    categoryName: 'transport',
    amenityName: 'Transporte al aeropuerto',
    description: 'Servicio de transporte al aeropuerto',
    icon: 'airport-shuttle',
    isActive: true
  },
  {
    amenityId: '2043',
    categoryName: 'general',
    amenityName: 'Atención multilingüe',
    description: 'Personal que habla múltiples idiomas',
    icon: 'language',
    isActive: true
  },
  {
    amenityId: '2390',
    categoryName: 'general',
    amenityName: 'Wifi gratis',
    description: 'Conexión WiFi gratuita disponible',
    icon: 'wifi',
    isActive: true
  },
  {
    amenityId: '1073743306',
    categoryName: 'transport',
    amenityName: 'Traslado a la estación de tren (recargo)',
    description: 'Servicio de traslado a estación de tren con recargo',
    icon: 'train',
    isActive: true
  },
  {
    amenityId: '2137',
    categoryName: 'general',
    amenityName: 'Alojamiento libre de humos',
    description: 'Establecimiento completamente libre de humo',
    icon: 'no-smoking',
    isActive: true
  },
  {
    amenityId: '324',
    categoryName: 'food',
    amenityName: 'Té o café en las zonas comunes',
    description: 'Servicio de té y café en áreas compartidas',
    icon: 'coffee',
    isActive: true
  },
  {
    amenityId: '369',
    categoryName: 'general',
    amenityName: 'Lavandería',
    description: 'Servicio de lavandería disponible',
    icon: 'laundry',
    isActive: true
  },
  {
    amenityId: '2387',
    categoryName: 'general',
    amenityName: 'Asistencia turística y para la compra de entradas',
    description: 'Ayuda con información turística y compra de entradas',
    icon: 'tour-guide',
    isActive: true
  },
  {
    amenityId: '3862',
    categoryName: 'general',
    amenityName: 'Aparcamiento sin asistencia (de pago)',
    description: 'Estacionamiento sin asistencia con costo',
    icon: 'parking',
    isActive: true
  },
  {
    amenityId: '43',
    categoryName: 'general',
    amenityName: 'Servicios de conserjería',
    description: 'Servicios de conserjería disponibles',
    icon: 'concierge',
    isActive: true
  },
  // Room amenities
  {
    amenityId: '1001',
    categoryName: 'room',
    amenityName: 'Televisión de pantalla plana',
    description: 'TV de pantalla plana en la habitación',
    icon: 'tv',
    isActive: true
  },
  {
    amenityId: '1002',
    categoryName: 'room',
    amenityName: 'Caja fuerte',
    description: 'Caja fuerte en la habitación',
    icon: 'safe',
    isActive: true
  },
  {
    amenityId: '1003',
    categoryName: 'room',
    amenityName: 'Escritorio',
    description: 'Escritorio de trabajo en la habitación',
    icon: 'desk',
    isActive: true
  },
  {
    amenityId: '1004',
    categoryName: 'room',
    amenityName: 'Cama supletoria',
    description: 'Cama adicional disponible',
    icon: 'bed',
    isActive: true
  },
  {
    amenityId: '1005',
    categoryName: 'room',
    amenityName: 'Cuna gratuita',
    description: 'Cuna para bebés disponible sin costo',
    icon: 'crib',
    isActive: true
  },
  // Bathroom amenities
  {
    amenityId: '2001',
    categoryName: 'bathroom',
    amenityName: 'Artículos de higiene personal',
    description: 'Productos de higiene personal incluidos',
    icon: 'toiletries',
    isActive: true
  },
  {
    amenityId: '2002',
    categoryName: 'bathroom',
    amenityName: 'Ducha con efecto lluvia',
    description: 'Ducha con cabezal de efecto lluvia',
    icon: 'shower',
    isActive: true
  },
  {
    amenityId: '2003',
    categoryName: 'bathroom',
    amenityName: 'Bañera profunda',
    description: 'Bañera de profundidad extra',
    icon: 'bathtub',
    isActive: true
  },
  // Kitchen amenities
  {
    amenityId: '3001',
    categoryName: 'kitchen',
    amenityName: 'Cocina equipada',
    description: 'Cocina completamente equipada',
    icon: 'kitchen',
    isActive: true
  },
  {
    amenityId: '3002',
    categoryName: 'kitchen',
    amenityName: 'Frigorífico',
    description: 'Refrigerador disponible',
    icon: 'fridge',
    isActive: true
  },
  {
    amenityId: '3003',
    categoryName: 'kitchen',
    amenityName: 'Horno',
    description: 'Horno para cocinar',
    icon: 'oven',
    isActive: true
  },
  {
    amenityId: '3004',
    categoryName: 'kitchen',
    amenityName: 'Microondas',
    description: 'Horno microondas disponible',
    icon: 'microwave',
    isActive: true
  },
  {
    amenityId: '3005',
    categoryName: 'kitchen',
    amenityName: 'Placa de cocina',
    description: 'Placa de cocina eléctrica o de gas',
    icon: 'stove',
    isActive: true
  }
];

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/travcoding', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('✅ Connected to MongoDB');
  
  try {
    // Clear existing amenities
    await Amenity.deleteMany({});
    console.log('🗑️  Cleared existing amenities');
    
    // Insert sample amenities
    const amenities = await Amenity.insertMany(sampleAmenities);
    console.log(`✅ Inserted ${amenities.length} amenities`);
    
    // Display summary
    console.log('\n📊 Sample Amenities Summary:');
    const categories = {};
    amenities.forEach(amenity => {
      if (!categories[amenity.categoryName]) {
        categories[amenity.categoryName] = 0;
      }
      categories[amenity.categoryName]++;
    });
    
    Object.entries(categories).forEach(([category, count]) => {
      console.log(`- ${category}: ${count} amenities`);
    });

    console.log('\n🔗 Test the API with:');
    console.log(`GET /api/amenities`);
    console.log(`GET /api/amenities/stats`);
    console.log(`GET /api/amenities/category/general`);
    console.log(`GET /api/amenities?search=wifi`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error loading amenities:', error);
    process.exit(1);
  }
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
  process.exit(1);
});
