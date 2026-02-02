const apiKey = 'YOUR_ACTUAL_API_KEY_HERE';
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

// Initialize Map
const map = L.map('map').setView([0, 0], 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
}).addTo(map);

const marker = L.marker([0, 0]).addTo(map);

// Function to fetch data
async function getIPData(query = '') {
    const isDomain = /[a-zA-Z]/.test(query);
    const param = isDomain ? `domain=${query}` : `ipAddress=${query}`;
    
    try {
        const response = await fetch(`https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}&${param}`);
        const data = await response.json();

        // 1. Update Text UI
        document.getElementById('ip-val').innerText = data.ip;
        document.getElementById('location-val').innerText = `${data.location.city}, ${data.location.region}`;
        document.getElementById('timezone-val').innerText = `UTC ${data.location.timezone}`;
        document.getElementById('isp-val').innerText = data.isp;

        // 2. Update Map
        const { lat, lng } = data.location;
        map.setView([lat, lng], 13);
        marker.setLatLng([lat, lng]);

    } catch (error) {
        alert("Unable to find location. Please check the IP or Domain.");
    }
}

// Event Listeners
searchBtn.addEventListener('click', () => getIPData(searchInput.value));
window.addEventListener('load', () => getIPData('')); // Load user's IP on startup