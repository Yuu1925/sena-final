# 🌿 EcoChocó — Proyecto Final SENA

Portal de ecoturismo para los 5 destinos del Chocó: **Nuquí, Bahía Solano, Quibdó, Tadó y Acandí**.  
Stack: **Vite + React + React-Bootstrap + Node.js/Express**

---

## 📁 Estructura del proyecto (exacta a la imagen)

```
p-final-sena/
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx       ← Barra de navegación con todos los destinos
│   │   ├── Footer.jsx       ← Pie de página
│   │   └── Carrusel.jsx     ← Galería automática (cambia sola cada 4s)
│   ├── pages/
│   │   ├── Home.jsx         ← Página principal
│   │   ├── Destino.jsx      ← Página individual con 5 pestañas
│   │   └── Contacto.jsx     ← Formulario de contacto
│   ├── App.css              ← Todos los estilos
│   ├── App.jsx              ← Router principal
│   ├── index.css            ← Reset global
│   └── main.jsx             ← Entry point de Vite
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── README.md
├── server.cjs               ← 🆕 Backend Node.js/Express
└── vite.config.js
```

---

## ⚙️ Instalación y arranque

### 1. Instalar dependencias frontend

```bash
npm install
```

### 2. Instalar dependencias del backend

```bash
npm install express cors
```
> (express y cors se instalan en el mismo proyecto, no hay carpeta separada)

### 3. Arrancar el backend

```bash
node server.cjs
# Backend en http://localhost:4000
```

### 4. Arrancar el frontend (otra terminal)

```bash
npm run dev
# Frontend en http://localhost:5173
```

> ✅ El `vite.config.js` ya tiene el proxy configurado: las llamadas a `/api/...` se redirigen automáticamente al backend en el puerto 4000.

---

## 🗺️ Rutas de la app

| Ruta                     | Qué muestra                              |
|--------------------------|------------------------------------------|
| `/`                      | Home con los 5 destinos                  |
| `/destino/nuqui`         | Nuquí (galería, mapa, hoteles…)          |
| `/destino/bahia-solano`  | Bahía Solano                             |
| `/destino/quibdo`        | Quibdó                                   |
| `/destino/tado`          | Tadó                                     |
| `/destino/acandi`        | Acandí                                   |
| `/contacto`              | Formulario de contacto                   |

## 🔌 API REST (backend)

| Método | Ruta                    | Descripción                  |
|--------|-------------------------|------------------------------|
| GET    | `/api/health`           | Estado del servidor          |
| GET    | `/api/destinos`         | Lista los 5 destinos         |
| GET    | `/api/destinos/:slug`   | Detalle de un destino        |
| POST   | `/api/contacto`         | Recibe formulario de contacto|

---

## 🖼️ Reemplazar imágenes con fotos reales del Chocó

En `server.cjs`, cada destino tiene:
- `imagen` → foto principal (hero)
- `galeria` → array de fotos para el carrusel

Cambia las URLs de Unsplash por rutas locales:
```js
imagen: '/imagenes/nuqui-hero.jpg',
galeria: [
  '/imagenes/nuqui-1.jpg',
  '/imagenes/nuqui-2.jpg',
]
```
Guarda las fotos en `public/imagenes/`.

---

## 🏨 Agregar un hotel

En `server.cjs`, dentro de `hoteles[]` del destino:
```js
{
  nombre: 'Nombre del Hotel',
  calificacion: 4.5,
  reseñas: 120,
  descripcion: 'Descripción breve.',
  precio: 'Desde $150.000/noche',
  imagen: '/imagenes/hotel-nombre.jpg',
  mapsLink: 'https://maps.google.com/?q=Nombre+Hotel+Destino',
}
```

---

## 🌐 Google Maps API Key (opcional)

Los iframes de mapas ya funcionan sin API Key.  
Para usar Places API (hoteles en tiempo real), crea un `.env`:
```
VITE_MAPS_KEY=tu_api_key
```
