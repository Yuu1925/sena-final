// server.cjs  — Backend Node.js + Express
// Correr con: node server.cjs
// Puerto: 4000

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:3000'] }));
app.use(express.json());

const destinos = [
  {
    id: 1, slug: 'nuqui', nombre: 'Nuquí', region: 'Chocó Pacífico',
    tagline: 'Ballenas jorobadas, selva virgen y playas salvajes',
    descripcion: 'Nuquí es uno de los santuarios de naturaleza más puros de Colombia. Ubicado en la costa del Pacífico chocoano, ofrece avistamiento de ballenas jorobadas entre julio y octubre, playas desiertas, selvas llenas de vida y comunidades afrocolombianas e indígenas que preservan sus tradiciones. El Parque Nacional Natural Utría está a solo unos minutos en lancha.',
    imagen: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200',
    galeria: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200','https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200','https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200','https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200'],
    temperatura: '26–32°C', mejorEpoca: 'Julio – Octubre',
    comoLlegar: 'Vuelo desde Medellín o Bogotá al aeropuerto Los Milanes de Nuquí. Operadores: Satena, Sarpa. Duración aprox: 45 min desde Medellín.',
    mapaEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63572.62!2d-77.2708!3d5.6972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e498f7e1a2b3c4d%3A0x1234567890abcdef!2sNuqu%C3%AD%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000000',
    actividades: ['🐋 Avistamiento de ballenas','🏄 Surf','🥾 Senderismo','🎣 Pesca artesanal','🦜 Observación de aves','🛶 Kayak','🌿 Turismo comunitario'],
    hoteles: [
      { nombre:'El Cantil Ecolodge', calificacion:4.8, reseñas:312, descripcion:'Lodge ecológico a orillas del Pacífico con paquetes de avistamiento de ballenas.', precio:'Desde $280.000/noche', imagen:'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600', mapsLink:'https://maps.google.com/?q=El+Cantil+Ecolodge+Nuqui' },
      { nombre:'Morromico Ecolodge', calificacion:4.6, reseñas:198, descripcion:'Hospedaje sostenible entre la selva y el mar.', precio:'Desde $220.000/noche', imagen:'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600', mapsLink:'https://maps.google.com/?q=Morromico+Ecolodge+Nuqui' },
      { nombre:'Posada Nativas Juancho', calificacion:4.4, reseñas:87, descripcion:'Posada familiar con cocina chocoana tradicional.', precio:'Desde $90.000/noche', imagen:'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600', mapsLink:'https://maps.google.com/?q=Posada+Juancho+Nuqui' },
    ],
  },
  {
    id: 2, slug: 'bahia-solano', nombre: 'Bahía Solano', region: 'Chocó Pacífico',
    tagline: 'El paraíso escondido del Pacífico colombiano',
    descripcion: 'Bahía Solano es puerta de entrada al Parque Nacional Natural Utría y uno de los mejores destinos de pesca deportiva del mundo. Sus playas, ríos y selva albergan tortugas, delfines, tiburones ballena y cientos de especies de aves.',
    imagen: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200',
    galeria: ['https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200','https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=1200','https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200','https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200'],
    temperatura: '27–33°C', mejorEpoca: 'Diciembre – Abril',
    comoLlegar: 'Vuelo desde Medellín al aeropuerto José Celestino Mutis. Operadores: Satena. También por mar desde Buenaventura.',
    mapaEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63572.62!2d-77.3934!3d6.2338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e499b05bd6b2f51%3A0xabcdef1234567890!2sBah%C3%ADa%20Solano%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000001',
    actividades: ['🎣 Pesca deportiva','🤿 Buceo','🐢 Avistamiento de tortugas','🥾 PNN Utría','🚣 Kayak','🍽️ Gastronomía afro'],
    hoteles: [
      { nombre:'Hotel Bahía Solano', calificacion:4.5, reseñas:245, descripcion:'Hotel principal con restaurante y tours a Utría.', precio:'Desde $180.000/noche', imagen:'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600', mapsLink:'https://maps.google.com/?q=Hotel+Bahia+Solano' },
      { nombre:'Playa de Oro Lodge', calificacion:4.7, reseñas:163, descripcion:'Lodge boutique a pie de playa con pesca deportiva y buceo.', precio:'Desde $320.000/noche', imagen:'https://images.unsplash.com/photo-1600011689032-8b628b8a8747?w=600', mapsLink:'https://maps.google.com/?q=Playa+de+Oro+Lodge+Bahia+Solano' },
    ],
  },
  {
    id: 3, slug: 'quibdo', nombre: 'Quibdó', region: 'Capital del Chocó',
    tagline: 'Cultura, música y puerta a la selva del Atrato',
    descripcion: 'Quibdó, capital del Chocó, es el corazón cultural de la región. Ciudad del Festival de San Pacho (Patrimonio UNESCO), de la música chirimía y de la cocina tradicional chocoana junto al caudaloso río Atrato.',
    imagen: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1200',
    galeria: ['https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1200','https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1200','https://images.unsplash.com/photo-1528702748617-c64d49f918af?w=1200','https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200'],
    temperatura: '28–35°C', mejorEpoca: 'Todo el año (Festival: Sep–Oct)',
    comoLlegar: 'Vuelo directo desde Bogotá o Medellín al Aeropuerto El Caraño. Avianca, Latam, Satena. Aprox. 40 min.',
    mapaEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63345.66!2d-76.6589!3d5.6919!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4a0c2bcde12345%3A0xfedcba9876543210!2sQuibd%C3%B3%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000002',
    actividades: ['🎭 Festival San Pacho','🎵 Música chirimía','🍜 Gastronomía local','🚣 Río Atrato','🏛️ Turismo cultural','🛍️ Artesanías'],
    hoteles: [
      { nombre:'Hotel Ciudadela', calificacion:4.3, reseñas:412, descripcion:'El hotel más reconocido de Quibdó, céntrico con piscina y restaurante.', precio:'Desde $150.000/noche', imagen:'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600', mapsLink:'https://maps.google.com/?q=Hotel+Ciudadela+Quibdo' },
      { nombre:'NH Quibdó', calificacion:4.6, reseñas:289, descripcion:'Hotel de cadena con todas las comodidades.', precio:'Desde $200.000/noche', imagen:'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600', mapsLink:'https://maps.google.com/?q=NH+Quibdo' },
    ],
  },
  {
    id: 4, slug: 'tado', nombre: 'Tadó', region: 'Chocó Interior',
    tagline: 'Ríos cristalinos, cascadas y tradición minera ancestral',
    descripcion: 'Tadó es un municipio del Chocó interior bañado por el río San Juan, con aguas cristalinas para rafting y natación. Sus cascadas escondidas, historia de minería ancestral y comunidades acogedoras lo hacen un destino auténtico.',
    imagen: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200',
    galeria: ['https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200','https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200','https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200','https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200'],
    temperatura: '24–30°C', mejorEpoca: 'Enero – Marzo',
    comoLlegar: 'Desde Quibdó en bus por la vía Quibdó–Pereira. Aprox. 2 horas.',
    mapaEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31791.09!2d-76.5656!3d5.2628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e499c0a1b2d3e4f%3A0x0fedcba987654321!2sTad%C3%B3%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000003',
    actividades: ['🌊 Rafting','💧 Cascadas','🎣 Pesca artesanal','🏘️ Turismo comunitario','⛏️ Minería ancestral','🍃 Senderismo'],
    hoteles: [
      { nombre:'Hostal Río Tadó', calificacion:4.2, reseñas:56, descripcion:'Hostal familiar a orillas del río con comida tradicional chocoana.', precio:'Desde $70.000/noche', imagen:'https://images.unsplash.com/photo-1600011689032-8b628b8a8747?w=600', mapsLink:'https://maps.google.com/?q=Hostal+Rio+Tado' },
    ],
  },
  {
    id: 5, slug: 'acandi', nombre: 'Acandí', region: 'Chocó Caribe',
    tagline: 'Tortugas marinas, coral y el Caribe más salvaje',
    descripcion: 'Acandí es la joya caribeña del Chocó en el golfo de Urabá. Sus playas de arena blanca son nido de tortugas carey y baula. Desde Capurganá y Sapzurro se puede caminar a Panamá, bucear en arrecifes vírgenes y perderse en la selva del Darién.',
    imagen: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200',
    galeria: ['https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200','https://images.unsplash.com/photo-1530053969600-caed2596d242?w=1200','https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=1200','https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200'],
    temperatura: '28–35°C', mejorEpoca: 'Diciembre – Abril',
    comoLlegar: 'Vuelo desde Medellín a Acandí, o lancha desde Turbo (Antioquia) — 1 hora aprox.',
    mapaEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31791.09!2d-77.2891!3d8.5113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e498a1b2c3d4e5f%3A0x123456789abcdef0!2sAcand%C3%AD%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000004',
    actividades: ['🐢 Tortugas marinas','🤿 Buceo','🐠 Snorkel','🏝️ Playas vírgenes','🎣 Pesca deportiva','🥾 Trekking a Panamá'],
    hoteles: [
      { nombre:'Hotel Playa Sapzurro', calificacion:4.7, reseñas:203, descripcion:'Hotel boutique a pie de playa con buceo y tortugas.', precio:'Desde $250.000/noche', imagen:'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600', mapsLink:'https://maps.google.com/?q=Hotel+Playa+Sapzurro+Acandi' },
      { nombre:'Ecohotel Capurganá', calificacion:4.5, reseñas:178, descripcion:'Alojamiento ecológico ideal para buceo en el Caribe chocoano.', precio:'Desde $190.000/noche', imagen:'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600', mapsLink:'https://maps.google.com/?q=Ecohotel+Capurgana+Acandi' },
    ],
  },
  {
    id: 6, slug: 'medio-atrato', nombre: 'Medio Atrato', region: 'Chocó Interior',
    tagline: 'El corazón fluvial del Chocó: selva, ríos y comunidades',
    descripcion: 'El Medio Atrato es una de las regiones más ricas en biodiversidad y cultura del Chocó. Atravesado por el gran río Atrato —uno de los más caudalosos de Colombia— alberga comunidades afrocolombianas que han preservado por siglos sus tradiciones, música, gastronomía y su relación sagrada con el agua y la selva. Ideal para turismo comunitario, observación de aves, pesca artesanal y ecoturismo fluvial.',
    imagen: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200',
    galeria: ['https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200','https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200','https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200','https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200','https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200'],
    temperatura: '27–34°C', mejorEpoca: 'Enero – Abril',
    comoLlegar: 'Desde Quibdó en lancha por el río Atrato hacia municipios del Medio Atrato (Bojayá, Murindó). Tiempo aprox: 2–4 horas según el destino.',
    mapaEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254508.19!2d-76.8!3d6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4a1234abcdef00%3A0xabcdef1234567890!2sMedio%20Atrato%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000005',
    actividades: ['🛶 Turismo fluvial','🦜 Observación de aves','🎣 Pesca artesanal','🌿 Turismo comunitario','🎵 Música folclórica','🍜 Gastronomía afrocolombiana','🌳 Senderismo en selva'],
    hoteles: [
      { nombre:'Posada Comunitaria Bojayá', calificacion:4.3, reseñas:42, descripcion:'Posada administrada por la comunidad local con recorridos fluviales y comida típica.', precio:'Desde $65.000/noche', imagen:'https://images.unsplash.com/photo-1600011689032-8b628b8a8747?w=600', mapsLink:'https://maps.google.com/?q=Bojaya+Choco+Colombia' },
      { nombre:'Ecolodge Río Atrato', calificacion:4.1, reseñas:28, descripcion:'Alojamiento ecológico a orillas del Atrato con paquetes de turismo comunitario.', precio:'Desde $80.000/noche', imagen:'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600', mapsLink:'https://maps.google.com/?q=Medio+Atrato+Choco' },
    ],
  },
  {
    id: 7, slug: 'unguia', nombre: 'Unguía', region: 'Chocó Caribe',
    tagline: 'Manglar, Darién y la frontera más salvaje de Colombia',
    descripcion: 'Unguía es un municipio del Chocó caribeño en el golfo de Urabá, puerta de entrada al Parque Nacional Natural Los Katíos (Patrimonio UNESCO). Un ecosistema único de manglares, selva húmeda tropical y ríos cristalinos. Sus comunidades indígenas Emberá y Wounaan ofrecen experiencias culturales únicas, y su avifauna (600+ especies) lo convierte en paraíso para el aviturismo.',
    imagen: 'https://images.unsplash.com/photo-1530053969600-caed2596d242?w=1200',
    galeria: ['https://images.unsplash.com/photo-1530053969600-caed2596d242?w=1200','https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200','https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=1200','https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200','https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200'],
    temperatura: '27–34°C', mejorEpoca: 'Diciembre – Marzo',
    comoLlegar: 'Lancha desde Turbo (Antioquia) cruzando el golfo de Urabá — aprox. 1.5 horas. También vuelo chárter desde Medellín o lancha desde Acandí (30 min).',
    mapaEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31791.09!2d-77.0854!3d8.0432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4980abcdef1234%3A0xfedcba0987654321!2sUngu%C3%ADa%2C%20Choc%C3%B3!5e0!3m2!1ses!2sco!4v1700000000006',
    actividades: ['🦜 Aviturismo (600+ especies)','🌿 PNN Los Katíos (UNESCO)','🛶 Recorridos en manglar','🏘️ Cultura Emberá y Wounaan','🤿 Snorkel','🎣 Pesca deportiva','🥾 Senderismo Darién'],
    hoteles: [
      { nombre:'Hotel Unguía Plaza', calificacion:4.0, reseñas:63, descripcion:'Hotel céntrico con restaurante de cocina caribeña chocoana.', precio:'Desde $110.000/noche', imagen:'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600', mapsLink:'https://maps.google.com/?q=Hotel+Unguia+Choco' },
      { nombre:'Posada Los Katíos', calificacion:4.4, reseñas:89, descripcion:'Posada ecológica con guías especializados en aviturismo y PNN Los Katíos.', precio:'Desde $140.000/noche', imagen:'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600', mapsLink:'https://maps.google.com/?q=Posada+Los+Katios+Unguia' },
      { nombre:'Ecohotel Darién', calificacion:4.2, reseñas:51, descripcion:'Alojamiento sostenible con paquetes de manglar y cultura indígena.', precio:'Desde $120.000/noche', imagen:'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600', mapsLink:'https://maps.google.com/?q=Ecohotel+Darien+Unguia' },
    ],
  },
];

app.get('/api/destinos', (req, res) => {
  const resumen = destinos.map(({ id, slug, nombre, region, tagline, imagen, temperatura, mejorEpoca }) => ({ id, slug, nombre, region, tagline, imagen, temperatura, mejorEpoca }));
  res.json({ success: true, total: resumen.length, data: resumen });
});

app.get('/api/destinos/:slug', (req, res) => {
  const destino = destinos.find(d => d.slug === req.params.slug);
  if (!destino) return res.status(404).json({ success: false, message: 'Destino no encontrado' });
  res.json({ success: true, data: destino });
});

app.post('/api/contacto', (req, res) => {
  const { nombre, email, destino, mensaje } = req.body;
  if (!nombre || !email || !mensaje) return res.status(400).json({ success: false, message: 'Nombre, email y mensaje son obligatorios.' });
  console.log('📬 Contacto:', { nombre, email, destino, mensaje });
  res.json({ success: true, message: `¡Gracias ${nombre}! Te responderemos pronto.` });
});

app.get('/api/health', (_req, res) => res.json({ status: 'ok', message: '🌿 DestinyChoco API — 7 destinos activos' }));
app.listen(PORT, () => console.log(`🌿 Backend en http://localhost:${PORT} — 7 destinos activos`));
