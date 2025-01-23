const apiUrl = 'https://api.open-meteo.com/v1/forecast';

// De code wordt pas uitgevoerd als de volledige DOM is geladen
document.addEventListener('DOMContentLoaded', () => {
  
  const locationInput = document.getElementById('location');
  const getWeatherButton = document.getElementById('get-weather');
  const weatherDataDiv = document.getElementById('weather-data');
  const errorMessageDiv = document.getElementById('error-message');

  // Event listener voor de 'Toon Weer' knop, wanneer geklikt wordt deze functie uitgevoerd
  getWeatherButton.addEventListener('click', async () => {
   
    const location = locationInput.value.trim();
    if (location) { // Controleer of er een geldige locatie is ingevoerd
      try {
        // Verkrijg de coördinaten van de ingevoerde locatie
        const coordinates = await getCoordinates(location);
        if (coordinates) {
          // Als coördinaten gevonden zijn, haal het weer op
          await fetchWeather(coordinates.lat, coordinates.lon);
        } else {
          // Als de coördinaten niet gevonden zijn, toon een foutmelding
          showError('Locatie niet gevonden.');
        }
      } catch (error) {
        // Als er een fout optreedt, toon de foutmelding
        showError(error.message);
      }
    } else {
      // Als er geen locatie is ingevoerd, toon een foutmelding
      showError('Voer een geldige locatie in.');
    }
  });

  // Functie om de coördinaten van de locatie op te halen
  async function getCoordinates(location) {
    // Roep de geocoding API aan om de coördinaten van de locatie op te halen
    const geocodingApi = `https://geocoding-api.open-meteo.com/v1/search?name=${location}`;
    try {
      const response = await fetch(geocodingApi);
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        // Als de locatie wordt gevonden, geef de coördinaten terug
        return {
          lat: data.results[0].latitude,
          lon: data.results[0].longitude,
        };
      }
    } catch {
      // Als er een fout optreedt bij het ophalen van de coördinaten, toon een foutmelding
      showError('Fout bij het ophalen van coördinaten.');
    }
    // Als geen coördinaten gevonden zijn, retourneer null
    return null;
  }

  // Functie om het weer op te halen met de opgegeven coördinaten
  async function fetchWeather(lat, lon) {
    try {
      
      const response = await fetch(
        `${apiUrl}?latitude=${lat}&longitude=${lon}&current_weather=true&daily=sunrise,sunset&timezone=auto`
      );
      const data = await response.json();
      if (data && data.current_weather && data.daily) {
        
        updateWeatherData(data);
      } else {
        
        throw new Error('Geen weergegevens beschikbaar.');
      }
    } catch {
      
      showError('Fout bij het ophalen van weergegevens.');
    }
  }

  // Functie om de weergegevens weer te geven
  function updateWeatherData(data) {
    const { current_weather, daily } = data;
    // Haal de weeremoji op op basis van de weerscode
    const emoji = getWeatherEmoji(current_weather.weathercode);
    const sunrise = daily.sunrise[0]; // Zonsopgang van vandaag
    const sunset = daily.sunset[0]; // Zonsondergang van vandaag

    // Werk de HTML bij met de opgehaalde weergegevens
    weatherDataDiv.innerHTML = `
      <h2>Weerinformatie</h2>
      <h3><strong>Temperatuur:</strong> ${current_weather.temperature}°C</h3>
      <h3><strong>Windsnelheid:</strong> ${current_weather.windspeed} km/h</h3>
      <h3><strong>Windrichting:</strong> ${current_weather.winddirection}°</h3>
      <h3><strong>Weer:</strong> ${emoji}</h5>
      <h3><strong>Zonsopkomst:</strong> ${formatTime(sunrise)}</h3>
      <h3><strong>Zonsondergang:</strong> ${formatTime(sunset)}</h3>
    `;
    // Verwijder eventuele foutmelding als er weergegevens zijn
    errorMessageDiv.textContent = '';
  }

  // Functie om de juiste weeremoji op te halen op basis van de weerscode
  function getWeatherEmoji(weatherCode) {
    switch (weatherCode) {
      case 0: // Helder
        return '☀️';
      case 1: // Licht bewolkt
      case 2: // Gedeeltelijk bewolkt
        return '⛅';
      case 3: // Bewolkt
        return '☁️';
      case 45: // Mist
      case 48: // Aanhoudende mist
        return '🌫️';
      case 51: // Lichte motregen
      case 53: // Matige motregen
      case 55: // Zware motregen
        return '🌦️';
      case 61: // Lichte regen
      case 63: // Matige regen
      case 65: // Zware regen
        return '🌧️';
      case 71: // Lichte sneeuwval
      case 73: // Matige sneeuwval
      case 75: // Zware sneeuwval
        return '❄️';
      case 95: // Onweer
        return '⛈️';
      case 96: // Onweer met lichte hagel
      case 99: // Onweer met zware hagel
        return '🌩️';
      default:
        return '🌈'; // Onbekend weer
    }
  }

  // Functie om een tijd te formatteren (zonsopkomst/zonsondergang)
  function formatTime(datetime) {
    const date = new Date(datetime);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  // Functie om een foutmelding te tonen
  function showError(message) {
    errorMessageDiv.textContent = message;
    weatherDataDiv.innerHTML = ''; 
  }
});
