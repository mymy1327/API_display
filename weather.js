const ACCESS_KEY = "e0e6f67d290f588bf2b1b853ee40663e";
const locationQuery = "Helsinki";
const units = "m";

const endpoint = 'http://api.weatherstack.com/current?access_key=${ACCESS_KEY}&query=${locationQuery}&units=${units}';

const displayElement = document.getElementById('weather-info');

async function fetchWeatherData() {
    try {
        const response = await fetch(endpoint);
        if (!response.ok) {
            displayElement.innerHTML = `<p>Error: Unable to fetch weather data. Status: ${response.status}</p>`;
            return;
        }

        const data = await response.json();

        if (data.error) {
            displayElement.innerHTML = `<p>API Error: ${data.error.info}</p>`;
        }

        const city = data.location.name;
        const country = data.location.country;
        const temperature = data.current.temperature;
        const descripsion = data.current.weather_descriptions[0];
        const humidity = data.current.humidity;

        displayElement.innerHTML = `
            <h2>Weather in ${city}, ${country}</h2>
            <p>Temperature: ${temperature} °C</p>
            <p>Description: ${descripsion}</p>
            <p>Humidity: ${humidity}%</p>
        `;
    } catch (error) {
        console.error('Fetch Error:', error);
        displayElement.innerHTML = `<p>Error: Unable to fetch weather data.</p>`;
    }
}

fetchWeatherData();