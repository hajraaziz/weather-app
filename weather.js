class Weather {
    constructor(city, state) {
        /** How to generate your own weather api:
         * go to openweathermap website
         * signup (you can enter your localhost address as company)
         * you will get a default api 
         */
        this.apiKey = //'your API key';
        this.city = city;
        this.state = state;
    }

    // Fetch weather from API
    async getWeather() {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${this.city},${this.state}&appid=${this.apiKey}&units=metric`);
        const responseData = await response.json();

        if (responseData.cod === '404') {
            throw new Error('City not found. Please check the city name and try again.');
        }

        return responseData;
    }

    // change weather location
    changeLocation(city, state) {
        this.city = city;
        this.state = state;
    }
}