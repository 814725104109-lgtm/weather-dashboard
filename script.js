
async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();

    const error = document.getElementById("error");

    error.innerText = "";

    if (city === "") {
        error.innerText = "Please enter a city name!";
        return;
    }

    try {

        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

        const geoResponse = await fetch(geoURL);

        const geoData = await geoResponse.json();

        if (!geoData.results) {
            throw new Error("City not found!");
        }

        const latitude = geoData.results[0].latitude;
        const longitude = geoData.results[0].longitude;

        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`;

        const response = await fetch(weatherURL);

        const data = await response.json();

        document.getElementById("cityName").innerText =
            geoData.results[0].name;

        document.getElementById("temperature").innerText =
            data.current.temperature_2m + " °C";

        document.getElementById("humidity").innerText =
            data.current.relative_humidity_2m + " %";

        document.getElementById("wind").innerText =
            data.current.wind_speed_10m + " km/h";

        document.getElementById("description").innerText =
            "Current Weather";

    }
    catch (err) {

        error.innerText = "City not found or network error!";

    }
}
