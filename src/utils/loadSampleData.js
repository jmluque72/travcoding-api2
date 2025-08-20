const mongoose = require('mongoose');
const Property = require('../models/Property');
require('dotenv').config();

const sampleProperty = {
  "propertyId": 3794623,
  "name": "3 Epoques Apartments by Adrez Living, Prague",
  "countryCode": "CZ",
  "cityName": "Prague",
  "lat": 50.08541,
  "lng": 14.417214,
  "zipCode": "11000",
  "starRating": 4,
  "phone": "420-222 743 781",
  "address": "Retezova 3",
  "reviews": 4.6,
  "reviewsCount": 239,
  "thumb": "https://travcoding-hotel-resources.s3.amazonaws.com/images/3794623/e0o3onlxag.jpg",
  "amenities": [
    {
      "categoryName": "general",
      "amenityName": "Servicio de tintorería/lavandería",
      "amenityId": "2070"
    },
    {
      "categoryName": "general",
      "amenityName": "Transporte al aeropuerto (de pago)",
      "amenityId": "56"
    },
    {
      "categoryName": "general",
      "amenityName": "Recogida en la estación de ferrocarril (de pago)",
      "amenityId": "4010"
    },
    {
      "categoryName": "general",
      "amenityName": "Accesible en silla de ruedas: no",
      "amenityId": "1073744740"
    },
    {
      "categoryName": "general",
      "amenityName": "Aparcamiento (plazas limitadas)",
      "amenityId": "3761"
    },
    {
      "categoryName": "general",
      "amenityName": "Consigna de equipaje",
      "amenityId": "4003"
    },
    {
      "categoryName": "general",
      "amenityName": "Check-out rápido",
      "amenityId": "2067"
    },
    {
      "categoryName": "general",
      "amenityName": "Transporte al aeropuerto",
      "amenityId": "2353"
    },
    {
      "categoryName": "general",
      "amenityName": "Atención multilingüe",
      "amenityId": "2043"
    },
    {
      "categoryName": "general",
      "amenityName": "Wifi gratis",
      "amenityId": "2390"
    },
    {
      "categoryName": "general",
      "amenityName": "Traslado a la estación de tren (recargo)",
      "amenityId": "1073743306"
    },
    {
      "categoryName": "general",
      "amenityName": "Alojamiento libre de humos",
      "amenityId": "2137"
    },
    {
      "categoryName": "general",
      "amenityName": "Té o café en las zonas comunes",
      "amenityId": "324"
    },
    {
      "categoryName": "general",
      "amenityName": "Lavandería",
      "amenityId": "369"
    },
    {
      "categoryName": "general",
      "amenityName": "Asistencia turística y para la compra de entradas",
      "amenityId": "2387"
    },
    {
      "categoryName": "general",
      "amenityName": "Aparcamiento sin asistencia (de pago)",
      "amenityId": "3862"
    },
    {
      "categoryName": "general",
      "amenityName": "Servicios de conserjería",
      "amenityId": "43"
    }
  ],
  "details": {
    "checkin": {
      "beginTime": "15:00",
      "endTime": "cualquier hora del día",
      "instructions": "<ul>  <li>Puede aplicarse un recargo por cada persona adicional, según la política del alojamiento.</li><li>No se garantizan las solicitudes especiales, que están sujetas a disponibilidad en el momento de la llegada y pueden suponer un recargo adicional.</li><li>Este alojamiento se reserva el derecho a efectuar una autorización de la tarjeta de crédito del huésped previa a la llegada.</li><li>Tenlo todo listo: consulta los últimos requisitos de viaje y medidas por el COVID-19 que haya vigentes en este destino antes de viajar.</li><li>Las normas culturales y las políticas para huéspedes pueden variar según el país y el alojamiento, que es el que dicta las políticas que aquí se muestran.</li>  </ul> <ul>  <li>Este establecimiento solicita el pago del importe completo en el momento de la entrada para todas las reservas en las que el pago se vaya a hacer en el establecimiento y no al efectuar la reserva.</li>  </ul>",
      "specialInstructions": "Este alojamiento ofrece un servicio de traslado desde el aeropuerto y la estación de tren (es posible que se apliquen cargos adicionales). Para organizar la recogida, los huéspedes deberán contactar con el alojamiento 24 horas antes de la llegada a través de los datos que aparecen en la confirmación de la reserva. Este alojamiento no dispone de recepción. El registro de entrada no se realiza en el alojamiento. Al llegar, dirígete a Jilska 9, Prague 1Ponte en contacto con el alojamiento a través de los datos que figuran en la confirmación de reserva al menos 24 horas antes de la llegada para organizar el registro de entrada. Los huéspedes deben ponerse en contacto con el alojamiento con antelación para recibir las instrucciones de entrada. Los anfitriones les estarán esperando en el alojamiento. Para obtener más información, ponte en contacto con el alojamiento usando los datos que aparecen en la confirmación de la reserva.",
      "minAge": 18
    },
    "checkout": {
      "time": "10:00"
    },
    "descriptions": {
      "amenities": "Aprovecha los prácticos servicios que se te ofrecen, como conexión a Internet wifi gratis o servicios de conserjería.",
      "businessAmenities": "Tendrás check-out exprés, tintorería y atención multilingüe a tu disposición. Pagando un pequeño suplemento podrás aprovechar prestaciones como servicio de transporte al aeropuerto (ida y vuelta) disponible 24 horas y servicio de traslado desde la estación de trenes.",
      "rooms": "Disfruta de una estancia fabulosa en una de las 8 habitaciones con decoraciones diferentes, todas equipadas con cocina con frigorífico y horno. La conexión a Internet wifi gratis te permite comunicarte con los tuyos, y en tus ratos libres tendrás un televisión de pantalla plana con canales por satélite para entretenerte. Entre las comodidades, se incluyen caja fuerte (cabe un portátil), escritorio y la posibilidad de solicitar cunas o camas infantiles gratuitas.",
      "attractions": "Las distancias se expresan en números redondos. <br /> <p>Iglesia de St. Giles: 0,1 km <br /> Ruta Real: 0,2 km <br /> Biblioteca nacional de Praga Clementinum: 0,2 km <br /> Museo Naprstek: 0,2 km <br /> Teatro Ta Fantastika: 0,3 km <br /> Ayuntamiento de Praga: 0,3 km <br /> Capilla de Belén: 0,3 km <br /> Torre del Puente Viejo: 0,3 km <br /> Reloj Astronómico de Praga: 0,3 km <br /> Museo del Puente de Carlos: 0,4 km <br /> Ayuntamiento de la Ciudad Vieja: 0,4 km <br /> Iglesia de San Nicolás en la Plaza de la Ciudad Vieja: 0,4 km <br /> Plaza de la Ciudad Vieja: 0,4 km <br /> Calle Na Prikope: 0,5 km <br /> Calle Parízská: 0,5 km <br /> </p><p>El aeropuerto más cercano se encuentra en Aeropuerto Václav Havel (PRG): 15 km</p>",
      "location": "Si te alojas en 3 Epoques Apartments by Prague Residences, disfrutarás de una céntrica ubicación en Praga, a pocos pasos de Iglesia de St. Giles y a cinco minutos a pie de Biblioteca nacional de Praga Clementinum.  Además, este apartamento de 4 estrellas se encuentra a 0,5 km de Teatro Ta Fantastika y a 1,2 km de Ayuntamiento de Praga.",
      "headline": "A poca distancia de Plaza de la Ciudad Vieja",
      "importantInformation": [],
      "distances": []
    },
    "policies": {
      "knowBeforeYouGo": "<ul>  <li>Se ofrece alojamiento gratuito a un máximo de un menor de hasta 2 años, siempre que ocupe la misma habitación que sus padres o tutores, utilizando las camas existentes. </li><li>Solo se permite el acceso a las habitaciones a los huéspedes registrados en el hotel. </li> <li>Este alojamiento no acepta mascotas ni perros guía. </li> <li>El aparcamiento tiene un límite de altura.</li><li>Este alojamiento indica que ha implementado medidas de limpieza adicional y de seguridad de los huéspedes.</li><li>El alojamiento dispone de un servicio de limpieza profesional; la limpieza se efectúa con desinfectante; las superficies de contacto habitual se limpian con desinfectante entre una estancia y otra y las sábanas y las toallas se lavan a 60º C o más.</li><li>Es posible realizar el registro de entrada sin contacto personal y el registro de salida sin contacto personal.</li> </ul>",
      "policyRestrictions": []
    },
    "guestRatings": {
      "count": 221,
      "overall": "4.6",
      "cleanliness": "4.6",
      "service": "4.6",
      "comfort": "4.5",
      "condition": "4.5",
      "neighborhood": "4.8",
      "amenities": "4.2",
      "recommendationPercent": "93.7"
    },
    "fees": {
      "mandatory": "<p>Los siguientes cargos se pagan en el alojamiento: </p> <ul><li>Este alojamiento cobra un impuesto municipal, aunque se pueden aplicar ciertas exenciones o reducciones. Para obtener más información, es posible ponerse en contacto con el alojamiento a través de los datos que figuran en la confirmación de la reserva.</li><li>Tasa municipal: 2.01 EUR por persona y por noche, hasta un máximo de 60 noches. Esta tasa no se aplica a menores de 18 años.</li> <li>Impuesto local: 1.9 EUR por persona por noche. No se aplica a los menores de 17 años.</li></ul> <p>Hemos incluido todos los cargos que nos ha proporcionado el alojamiento. </p>",
      "optional": "<ul>      <li>Transporte al aeropuerto: 27 EUR por vehículo solo ida.</li>  <li>Aparcamiento: 25 EUR por noche</li>           <li>Cama adicional: 20 EUR por noche</li>            </ul> <p>La lista anterior puede estar incompleta. Además, es posible que los impuestos no estén incluidos. Importes sujetos a cambios. </p>"
    },
    "chain": {
      "id": "0",
      "name": "Independent"
    },
    "brand": {
      "id": "0",
      "name": "Independent"
    },
    "onSitePayments": {
      "currency": "EUR",
      "types": [
        {
          "id": 189,
          "name": "Visa"
        },
        {
          "id": 179,
          "name": "Diners Club"
        },
        {
          "id": 1073742461,
          "name": "Tarjetas de débito"
        },
        {
          "id": 180,
          "name": "Discover"
        },
        {
          "id": 407,
          "name": "Efectivo"
        },
        {
          "id": 183,
          "name": "JCB International"
        },
        {
          "id": 184,
          "name": "Mastercard"
        }
      ]
    },
    "languages": ["Checo", "Inglés"],
    "statistics": ["Número de edificios o torres: 1", "Número total de habitaciones: 8", "Número de plantas: 3"],
    "recreationalActivities": [],
    "airports": [],
    "activities": [],
    "transportation": [],
    "images": [
      {
        "name": "Primary image",
        "url": "https://travcoding-hotel-resources.s3.amazonaws.com/images/3794623/e0o3onlxag.jpg",
        "heroImage": true,
        "width": "350"
      }
    ]
  },
  "rooms": [
    {
      "propertyRoomId": 0,
      "roomId": "215133321",
      "name": "Estudio",
      "description": "<p><strong>1 cama de matrimonio grande</strong>.</p><p>Habitación de 46 m² con decoración personalizada y vistas a la ciudad y al patio. </p><br/><p><b>Disposición:</b> sala de estar independiente.</p><p><b>Internet</b>: wifi gratis. </p> <p><b>Entretenimiento:</b> televisión de pantalla plana con canales por satélite y Netflix.</p> <p><b>Comida y bebida:</b> cocina con frigorífico, placa de cocina, horno y microondas.</p><p><b>Descanso:</b> juegos de cama hipoalergénicos, cortinas opacas y sábanas.</p><p><b>Cuarto de baño:</b> baño privado con artículos de higiene personal de diseño y ducha con cabezal de ducha con efecto lluvia.</p><p><b>Detalles prácticos:</b> jardincillo, sofá cama doble y caja fuerte (con capacidad para un ordenador portátil); camas supletorias disponibles a petición, y cunas o camas infantiles gratis, también a petición.</p><p><b>Comodidades:</b> calefacción y ventilador portátil.</p><p>No fumadores, renovada en noviembre de 2017.</p>",
      "images": [],
      "amenities": [],
      "bedTypes": [],
      "outdoorLivingSpaceInfo": [],
      "kitchenInfo": [],
      "accessibilities": []
    },
    {
      "propertyRoomId": 0,
      "roomId": "215133319",
      "name": "Apartamento, 2 habitaciones",
      "description": "<p><strong>2 camas de matrimonio grandes</strong>.</p><p>Habitación de 67 m² con decoración personalizada y vistas a la ciudad y al patio. </p><br/><p><b>Disposición:</b> 2 habitaciones, salón y comedor.</p><p><b>Internet</b>: wifi gratis. </p> <p><b>Entretenimiento:</b> televisión de pantalla plana con canales por satélite y Netflix.</p> <p><b>Comida y bebida:</b> cocina con frigorífico, placa de cocina, horno y microondas.</p><p><b>Descanso:</b> juegos de cama hipoalergénicos, cortinas opacas y sábanas.</p><p><b>Cuarto de baño:</b> baño privado con artículos de higiene personal de diseño y ducha con cabezal de ducha con efecto lluvia.</p><p><b>Detalles prácticos:</b> jardincillo, sofá cama doble y caja fuerte (con capacidad para un ordenador portátil); camas supletorias disponibles a petición, y cunas o camas infantiles gratis, también a petición.</p><p><b>Comodidades:</b> calefacción y ventilador portátil.</p><p>No fumadores, renovada en noviembre de 2017.</p>",
      "images": [],
      "amenities": [],
      "bedTypes": [],
      "outdoorLivingSpaceInfo": [],
      "kitchenInfo": [],
      "accessibilities": []
    }
  ],
  "direct": false
};

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

const loadSampleData = async () => {
  try {
    await connectDB();

    // Check if property already exists
    const existingProperty = await Property.findOne({ propertyId: sampleProperty.propertyId });
    if (existingProperty) {
      console.log('⚠️  Property already exists in database');
      return;
    }

    // Create new property
    const property = new Property(sampleProperty);
    await property.save();

    console.log('✅ Sample property loaded successfully');
    console.log(`📊 Property ID: ${property.propertyId}`);
    console.log(`🏨 Name: ${property.name}`);
    console.log(`📍 Location: ${property.cityName}, ${property.countryCode}`);

    // Get stats
    const stats = await Property.aggregate([
      {
        $group: {
          _id: null,
          totalProperties: { $sum: 1 },
          avgRating: { $avg: '$starRating' },
          avgReviews: { $avg: '$reviews' }
        }
      }
    ]);

    if (stats.length > 0) {
      console.log('\n📈 Database Statistics:');
      console.log(`Total Properties: ${stats[0].totalProperties}`);
      console.log(`Average Rating: ${stats[0].avgRating.toFixed(2)}`);
      console.log(`Average Reviews: ${stats[0].avgReviews.toFixed(2)}`);
    }

  } catch (error) {
    console.error('❌ Error loading sample data:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

// Run the script
if (require.main === module) {
  loadSampleData();
}

module.exports = { loadSampleData };
