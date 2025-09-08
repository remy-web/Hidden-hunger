// Bilingual toggle
const langToggle = document.getElementById('lang-toggle');
let currentLang = 'en';

langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'rw' : 'en';
  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.getAttribute(`data-${currentLang}`);
  });
  langToggle.textContent = currentLang === 'en' ? 'Kinyarwanda' : 'English';
});

// Leaflet map
const map = L.map('map').setView([-1.95, 30.06], 8); // Rwanda
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18,
}).addTo(map);

fetch('data/sample-districts.geojson')
  .then(res => res.json())
  .then(data => {
    L.geoJSON(data).addTo(map);
  });

// Weather forecast using Open-Meteo (Kigali as default)
fetch('https://api.open-meteo.com/v1/forecast?latitude=-1.95&longitude=30.06&current_weather=true')
  .then(res => res.json())
  .then(data => {
    document.getElementById('weather-info').textContent =
      `Temperature: ${data.current_weather.temperature}°C, Windspeed: ${data.current_weather.windspeed} km/h`;
  });

// Marketplace listing
const form = document.getElementById('listing-form');
const listingsDiv = document.getElementById('listings');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const product = form.product.value;
  const quantity = form.quantity.value;
  const phone = form.phone.value;

  const listing = document.createElement('div');
  listing.textContent = `${product} - ${quantity} units - Call: ${phone}`;
  listingsDiv.appendChild(listing);

  form.reset();
});
