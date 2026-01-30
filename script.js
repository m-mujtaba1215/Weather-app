function getWeather() {
const cityName = document.getElementById("input").value;

fetch(
  `https://api.weatherapi.com/v1/current.json?key=2af212c7dd394669810154712263001&q=${cityName}`
)
  .then(res => res.json())
  .then(weather => {
    document.getElementById("city").innerText = weather.location.name;
    document.getElementById("temp").innerText =
      weather.current.temp_c + "°C";
    document.getElementById("condition").innerText =
      weather.current.condition.text;
    document.getElementById("humidity").innerText =
      "💧 " + weather.current.humidity + "%";
    document.getElementById("wind").innerText =
      "🌬 " + weather.current.wind_kph + " km/h";
   
  })
  .catch(err => console.error(err));}
