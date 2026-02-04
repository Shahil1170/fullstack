const API_KEY = "3132bb01c36d66225c4c22b293e0adc0";
const weatherCards = document.getElementById("weatherCards");
const loadBtn = document.getElementById("loadBtn");


async function fetchWeather(city = "New York") {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
    );

    const data = await response.json();

    const { list, city: cityInfo } = data;

    displayForecast(list, cityInfo.name);
  } catch (error) {
    console.error("Weather fetch failed:", error);
  }
}


function displayForecast(forecastList, cityName) {
  weatherCards.innerHTML = `<h2>${cityName} Training Forecast</h2>`;

  forecastList
    .filter((_, index) => index % 8 === 0) 
    .map(({ main, weather, dt_txt }) => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <h4>${dt_txt.split(" ")[0]}</h4>
        <p>${weather[0].description}</p>
        <p>🌡 ${main.temp} °C</p>
      `;

      weatherCards.appendChild(card);
    });
}


loadBtn.addEventListener("click", () => {
  const city = document.getElementById("cityInput").value;
  fetchWeather(city);
});


fetchWeather();
