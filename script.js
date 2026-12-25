

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");




searchBtn.addEventListener("click", getWeather);


// 3. Convert weather codes into readable conditions

function getCondition(code) {

    const conditions = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Foggy",
        48: "Foggy",
        51: "Light Drizzle",
        53: "Drizzle",
        55: "Heavy Drizzle",
        61: "Light Rain",
        63: "Moderate Rain",
        65: "Heavy Rain",
        71: "Light Snow",
        73: "Snow",
        75: "Heavy Snow",
        80: "Rain Showers",
        81: "Moderate Rain Showers",
        82: "Heavy Rain Showers",
        95: "Thunderstorm",
        96: "Thunderstorm with Hail",
        99: "Heavy Thunderstorm"
    };

    return conditions[code] || "Unknown Condition";
}




async function getWeather() {

    

    const cityName = cityInput.value.trim();

   

    if (!cityName) {

        document.getElementById("message").textContent =
            "Please enter a city name";

        return;
    }

    try {

        

        document.getElementById("message").textContent =
            "Loading...";


       

        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=10&countryCode=IN&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to search for city");
        }

        const geoData = await geoResponse.json();


       

        if (!geoData.results || geoData.results.length === 0) {

            throw new Error("City not found. Please try again.");

        }


        

        const {
            name,
            latitude,
            longitude,
            country
        } = geoData.results[0];


        

        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to retrieve weather data");
        }

        const weatherData = await weatherResponse.json();


        // STEP 4: Extract weather information

        const {
            temperature_2m,
            relative_humidity_2m,
            wind_speed_10m,
            apparent_temperature,
            weather_code
        } = weatherData.current;


        // STEP 5: Display weather information in HTML

        document.getElementById("city").textContent =
            `${name}, ${country}`;

        document.getElementById("temperature").textContent =
            `${temperature_2m}°C`;

        document.getElementById("condition").textContent =
            getCondition(weather_code);

        document.getElementById("humidity").textContent =
            `Humidity: ${relative_humidity_2m}%`;

        document.getElementById("wind").textContent =
            `Wind Speed: ${wind_speed_10m} km/h`;

        document.getElementById("message").textContent = "";


        // Optional: Display feels-like temperature in console

        console.log("Feels like:", apparent_temperature, "°C");

        console.log("Weather data:", weatherData);


    } catch (error) {

        // STEP 6: Handle errors

        document.getElementById("message").textContent =
            error.message;

        console.log("Error:", error);

    }

}
