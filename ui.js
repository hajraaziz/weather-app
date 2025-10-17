class UI {
  constructor() {
    this.location = document.getElementById('w-location');
    this.desc = document.getElementById('w-desc');
    this.string = document.getElementById('w-string');
    this.details = document.getElementById('w-details');
    this.icon = document.getElementById('w-icon');
    this.feelslike = document.getElementById('w-feels-like');
    this.dewpoint = document.getElementById('w-dewpoint');
    this.wind = document.getElementById('w-wind');
    this.humidity = document.getElementById('w-humidity');
  }

  paint(weather) {
    console.log(weather); // keep for debugging

    // City name
    this.location.textContent = weather.name;

    // Weather description
    this.desc.textContent = weather.weather[0].description;

    // Temperature
    this.string.textContent = `${weather.main.temp}°C`;

    // Icon URL
    const iconCode = weather.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    this.icon.setAttribute('src', iconUrl);

    // Humidity
    this.humidity.textContent = `Humidity: ${weather.main.humidity}%`;

    // Feels like
    this.feelslike.textContent = `Feels like: ${weather.main.feels_like}°C`;

    // Wind speed
    this.wind.textContent = `Wind: ${weather.wind.speed} m/s`;

    // Dew point (not available in free API)
    this.dewpoint.textContent = `Dew point: Not available`;
  }
}
