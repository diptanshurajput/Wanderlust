const axios = require('axios');


async function getOSMCoordinates(address) {
    // OpenStreetMap rules ke mutabik 'User-Agent' header bhejna compulsory hai
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`;

    try {
        const response = await axios.get(url, {
            headers: { 'User-Agent': 'WanderlustProjectApp' } 
        });

        if (response.data && response.data.length > 0) {
            let lat = response.data[0].lat;
            let lon = response.data[0].lon;
            return { lat: parseFloat(lat), lon: parseFloat(lon) };
        }
        return { lat: 28.6139, lon: 77.2090 };
    } catch (error) {
        console.error("OSM Geocoding error:", error.message);
        return { lat: 28.6139, lon: 77.2090 };
    }
}


module.exports = getOSMCoordinates;
 