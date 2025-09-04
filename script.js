const apiKey = "cb2e091483c0bfa139eb916e02b58a66";
const cityInput = document.getElementById("city-input");
const getWeatherBtn = document.getElementById("get-weather");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const icon = document.getElementById("icon");

getWeatherBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) {
    alert("Please enter a city name");
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => {
      if (!response.ok) throw new Error("City not found");
      return response.json();
    })
    .then(data => {
      cityName.textContent = data.name;
      temperature.textContent = `Temperature: ${data.main.temp}°C`;
      description.textContent = `Weather: ${data.weather[0].description}`;
      icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
      icon.alt = data.weather[0].description;
    })
    .catch(err => {
      alert(err.message);
      cityName.textContent = "";
      temperature.textContent = "";
      description.textContent = "";
      icon.src = "";
    });
});
 