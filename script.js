const weatherData = {
  Delhi: {
    temp: "35°C",
    humidity: "40%",
    wind: "10 km/h",
    condition: "Sunny ☀️"
  },
  Mumbai: {
    temp: "30°C",
    humidity: "70%",
    wind: "15 km/h",
    condition: "Humid 🌫"
  },
  Kanpur: {
    temp: "36°C",
    humidity: "35%",
    wind: "12 km/h",
    condition: "Hot 🔥"
  },
  Bangalore: {
    temp: "25°C",
    humidity: "60%",
    wind: "8 km/h",
    condition: "Cloudy ☁️"
  }
};

function updateWeather() {
  const city = document.getElementById("city").value;

  if (city === "") return;

  const data = weatherData[city];

  document.getElementById("temp").innerText = data.temp;
  document.getElementById("humidity").innerText = data.humidity;
  document.getElementById("wind").innerText = data.wind;
  document.getElementById("condition").innerText = data.condition;
}