
    const API_KEY = "adcaf4656f74f958e7d3d5d8fb437a08"; 

    async function getWeather() {
      const city = document.getElementById("city").value;
      const output = document.getElementById("output");
      const error = document.getElementById("error");
      const container = document.getElementById("container");

      if (!city) {
        error.textContent = "⚠️ Please enter a city name.";
        container.style.display = "none";
        return;
      }

      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        const data = await res.json();

        if (data.cod !== 200) {
          error.textContent = "❌ City not found!";
          container.style.display = "none";
          return;
        }

        error.textContent = "";
        container.style.display = "block"; // Show card after successful search

        const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
        const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();
        const dateTime = new Date().toLocaleString();

        output.innerHTML = `
          <h2>${data.name}, ${data.sys.country}</h2>
          <p>${dateTime}</p>
          <img class="icon" src="http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather icon">
          <p style="text-transform: capitalize;">${data.weather[0].description}</p>
          <h3>${data.main.temp}°C</h3>
          <p>Feels like: ${data.main.feels_like}°C</p>
          <p>Min: ${data.main.temp_min}°C | Max: ${data.main.temp_max}°C</p>
          <p>🌡️ Humidity: ${data.main.humidity}%</p>
          <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
          <p>🌅 Sunrise: ${sunrise}</p>
          <p>🌇 Sunset: ${sunset}</p>
        `;
      } catch (err) {
        error.textContent = "⚠️ Failed to fetch weather data.";
        container.style.display = "none";
      }
    }
 