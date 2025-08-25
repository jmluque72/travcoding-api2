const mongoose = require('mongoose');
require('dotenv').config();

const Review = require('../models/Review');

// Sample reviews data
const sampleReviews = [
  {
    reviewId: 'rev_001',
    propertyId: 3794623,
    guestName: 'María García',
    rating: 5,
    title: 'Excelente ubicación y servicio',
    content: 'El apartamento está perfectamente ubicado en el centro de Praga. La limpieza es impecable y el personal es muy amable. Definitivamente volvería.',
    reviewDate: new Date('2024-01-15'),
    language: 'es',
    verified: true,
    helpful: 12,
    categories: {
      cleanliness: 5,
      service: 5,
      comfort: 4,
      condition: 5,
      neighborhood: 5,
      amenities: 4
    },
    tags: ['excelente ubicación', 'limpieza', 'personal amable'],
    isActive: true
  },
  {
    reviewId: 'rev_002',
    propertyId: 3794623,
    guestName: 'John Smith',
    rating: 4,
    title: 'Great apartment in Prague center',
    content: 'Very comfortable apartment with all necessary amenities. The location is perfect for exploring Prague. The only minor issue was the WiFi speed.',
    reviewDate: new Date('2024-01-10'),
    language: 'en',
    verified: true,
    helpful: 8,
    categories: {
      cleanliness: 4,
      service: 4,
      comfort: 5,
      condition: 4,
      neighborhood: 5,
      amenities: 3
    },
    tags: ['comfortable', 'good location', 'wifi issue'],
    isActive: true
  },
  {
    reviewId: 'rev_003',
    propertyId: 3794623,
    guestName: 'Anna Kowalska',
    rating: 5,
    title: 'Świetne miejsce na pobyt w Pradze',
    content: 'Apartament jest bardzo czysty i dobrze wyposażony. Lokalizacja jest idealna - blisko do wszystkich atrakcji. Polecam!',
    reviewDate: new Date('2024-01-08'),
    language: 'pl',
    verified: false,
    helpful: 5,
    categories: {
      cleanliness: 5,
      service: 5,
      comfort: 5,
      condition: 5,
      neighborhood: 5,
      amenities: 5
    },
    tags: ['czysty', 'dobra lokalizacja', 'polecam'],
    isActive: true
  },
  {
    reviewId: 'rev_004',
    propertyId: 3794623,
    guestName: 'Pierre Dubois',
    rating: 3,
    title: 'Correct mais pourrait être mieux',
    content: 'L\'appartement est correct mais manque de quelques équipements. La localisation est bonne mais le bruit de la rue peut être dérangeant.',
    reviewDate: new Date('2024-01-05'),
    language: 'fr',
    verified: true,
    helpful: 3,
    categories: {
      cleanliness: 4,
      service: 3,
      comfort: 3,
      condition: 3,
      neighborhood: 4,
      amenities: 2
    },
    tags: ['correct', 'bruit', 'manque équipements'],
    isActive: true
  },
  {
    reviewId: 'rev_005',
    propertyId: 3794623,
    guestName: 'Hans Mueller',
    rating: 4,
    title: 'Gute Lage, saubere Unterkunft',
    content: 'Die Wohnung ist sauber und gut gelegen. Das Personal war freundlich. Einziger Nachteil: Das Parken ist schwierig in der Gegend.',
    reviewDate: new Date('2024-01-03'),
    language: 'de',
    verified: false,
    helpful: 7,
    categories: {
      cleanliness: 5,
      service: 4,
      comfort: 4,
      condition: 4,
      neighborhood: 4,
      amenities: 3
    },
    tags: ['sauber', 'gute lage', 'parken schwierig'],
    isActive: true
  },
  {
    reviewId: 'rev_006',
    propertyId: 3794623,
    guestName: 'Carlos Rodriguez',
    rating: 5,
    title: 'Perfecto para una estancia en Praga',
    content: 'El apartamento superó todas nuestras expectativas. Muy espacioso, limpio y con todo lo necesario. La ubicación es inmejorable.',
    reviewDate: new Date('2024-01-01'),
    language: 'es',
    verified: true,
    helpful: 15,
    categories: {
      cleanliness: 5,
      service: 5,
      comfort: 5,
      condition: 5,
      neighborhood: 5,
      amenities: 5
    },
    tags: ['perfecto', 'espacioso', 'ubicación inmejorable'],
    isActive: true
  },
  {
    reviewId: 'rev_007',
    propertyId: 3794623,
    guestName: 'Sarah Johnson',
    rating: 4,
    title: 'Lovely apartment with character',
    content: 'Beautiful apartment with lots of character. The kitchen is well equipped and the beds are comfortable. Great value for money.',
    reviewDate: new Date('2023-12-28'),
    language: 'en',
    verified: true,
    helpful: 9,
    categories: {
      cleanliness: 4,
      service: 4,
      comfort: 5,
      condition: 4,
      neighborhood: 4,
      amenities: 4
    },
    tags: ['beautiful', 'character', 'good value'],
    isActive: true
  },
  {
    reviewId: 'rev_008',
    propertyId: 3794623,
    guestName: 'Roberto Bianchi',
    rating: 3,
    title: 'Appartamento discreto',
    content: 'L\'appartamento è discreto ma ha alcuni problemi. Il riscaldamento non funzionava bene e c\'era rumore dalla strada.',
    reviewDate: new Date('2023-12-25'),
    language: 'it',
    verified: false,
    helpful: 2,
    categories: {
      cleanliness: 3,
      service: 3,
      comfort: 2,
      condition: 3,
      neighborhood: 3,
      amenities: 3
    },
    tags: ['discreto', 'problemi riscaldamento', 'rumore'],
    isActive: true
  },
  {
    reviewId: 'rev_009',
    propertyId: 3794623,
    guestName: 'Elena Petrov',
    rating: 5,
    title: 'Отличная квартира в центре Праги',
    content: 'Квартира очень чистая и удобная. Расположение идеальное - рядом все достопримечательности. Персонал очень дружелюбный.',
    reviewDate: new Date('2023-12-20'),
    language: 'ru',
    verified: true,
    helpful: 6,
    categories: {
      cleanliness: 5,
      service: 5,
      comfort: 5,
      condition: 5,
      neighborhood: 5,
      amenities: 4
    },
    tags: ['чистая', 'удобная', 'идеальное расположение'],
    isActive: true
  },
  {
    reviewId: 'rev_010',
    propertyId: 3794623,
    guestName: 'Lars Andersen',
    rating: 4,
    title: 'God lejlighed i Prag centrum',
    content: 'Lejligheden er ren og godt udstyret. Beliggenheden er perfekt for at udforske Prag. Kan varmt anbefales.',
    reviewDate: new Date('2023-12-18'),
    language: 'da',
    verified: false,
    helpful: 4,
    categories: {
      cleanliness: 4,
      service: 4,
      comfort: 4,
      condition: 4,
      neighborhood: 5,
      amenities: 4
    },
    tags: ['ren', 'godt udstyret', 'perfekt beliggenhed'],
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
    // Clear existing reviews
    await Review.deleteMany({});
    console.log('🗑️  Cleared existing reviews');
    
    // Insert sample reviews
    const reviews = await Review.insertMany(sampleReviews);
    console.log(`✅ Inserted ${reviews.length} reviews`);
    
    // Display summary
    console.log('\n📊 Sample Reviews Summary:');
    const languages = {};
    const ratings = {};
    reviews.forEach(review => {
      // Language distribution
      if (!languages[review.language]) {
        languages[review.language] = 0;
      }
      languages[review.language]++;
      
      // Rating distribution
      if (!ratings[review.rating]) {
        ratings[review.rating] = 0;
      }
      ratings[review.rating]++;
    });
    
    console.log('\n🌍 Languages:');
    Object.entries(languages).forEach(([lang, count]) => {
      console.log(`- ${lang}: ${count} reviews`);
    });
    
    console.log('\n⭐ Ratings:');
    Object.entries(ratings).sort(([a], [b]) => b - a).forEach(([rating, count]) => {
      console.log(`- ${rating} stars: ${count} reviews`);
    });

    console.log('\n🔗 Test the API with:');
    console.log(`GET /api/reviews`);
    console.log(`GET /api/reviews/stats`);
    console.log(`GET /api/reviews/property/3794623`);
    console.log(`GET /api/reviews/property/3794623/stats`);
    console.log(`GET /api/reviews?rating=5&language=es`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error loading reviews:', error);
    process.exit(1);
  }
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
  process.exit(1);
});
