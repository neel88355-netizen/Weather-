document.addEventListener("DOMContentLoaded", () => {
  let cityInput = document.getElementById("city-input");
  let getWeatherBtn = document.getElementById("get-weather-btn");
  let weatherInfo = document.getElementById("weather-info");
  let cityNameDisplay = document.getElementById("city-name");
  let temperatureDisplay = document.getElementById("temperature");
  let descriptionDisplay = document.getElementById("description");
  let errorMessage = document.getElementById("error-message");

  let API_KEY = "ebafa80c0cfb23d9f851f386ddd88bbf";

  getWeatherBtn.addEventListener("click", async () => {
    let city = cityInput.value.trim();
    if (!city) return;

    // it may throw an error
    //server/database is always in another continent

    try {
      let weatherData = await fetchWeatherData(city);
      displayWeatherData(weatherData);
      cityInput.value = " ";
    } catch (error) {
      showError();
    }
  });

  async function fetchWeatherData(city) {
    //get the data
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    let response = await fetch(url);
    if (!response.ok) {
      throw new Error("City Not Found.");
    }
    let data = await response.json();
    return data;
  }

  function displayWeatherData(data) {
    console.log(data);
    const { name, main, weather } = data;

    cityNameDisplay.innerHTML = name;
    temperatureDisplay.innerHTML = `Temperature: ${main.temp}°C`;
    descriptionDisplay.innerHTML = `Weather: ${weather[0].description}`;

    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
}

function showError() {
    errorMessage.classList.remove("hidden");
    weatherInfo.classList.add("hidden");
  }
});
