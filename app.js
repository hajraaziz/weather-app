// Init Storage
const storage = new AppStorage();
// Get stored location data
const weatherLocation = storage.getLocationData();

// Init weather object
const weather = new Weather(weatherLocation.city, weatherLocation.state);

// Init UI
const ui = new UI();

// Get weather on DOM load
document.addEventListener('DOMContentLoaded', getWeather);

// Change location event
document.getElementById('w-change-btn').addEventListener('click', (e) => {
    const city = document.getElementById('city').value;
    const state = document.getElementById('state').value;

    // Change location (using country code instead of state)
    weather.changeLocation(city, state);

    // Set locatio in LS
    storage.setLocationData(city, state);

    // Get and display weather
    getWeather();
    
    // Close Modal (Bootstrap 5 way)
    const modal = bootstrap.Modal.getInstance(document.getElementById('locModal'));
    modal.hide();
});

function getWeather() {
    weather.getWeather()
        .then(results => {
            console.log(results);
            ui.paint(results);
        })
        .catch(err => {
            console.error(err);
            alert(err.message);
        })
}