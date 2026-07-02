const inputSearch = document.getElementById("weather");
const searchButton = document.getElementById("searchBtn");
const nameOfCity = document.getElementById("cityName");
const temprature = document.getElementById("mainTemp");

const forecastCards = document.querySelectorAll(".card7-item");
const feelsLike = document.querySelector(".card4 .card1:nth-child(1) p");
const humidity = document.querySelector(".card4 .card1:nth-child(2) p");
const wind = document.querySelector(".card4 .card1:nth-child(3) p");
const precipitation = document.querySelector(".card4 .card1:nth-child(4) p"); 
const apiKey = "24d8db62c51149f893d105052260207"; 

async function getWeatherinfo(city) {
    try {
       
        const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=7&aqi=no&alerts=no`;
        const response = await fetch(url);
        if (!response.ok) {
            console.log("You entered a wrong city name");
            alert("City not found! Please check spelling.");
            return;
        }
        
        const data = await response.json();
        console.log(data.current);

          const forecast = data.forecast.forecastday;

forecast.forEach((day, index) => {

    const card = forecastCards[index];

    card.querySelector(".day").textContent =
        new Date(day.date).toLocaleDateString("en-US", {
            weekday: "short"
        });

    card.querySelector(".temp").textContent =
        `${Math.round(day.day.avgtemp_c)}°`;
});

        nameOfCity.textContent = `${data.location.name}, ${data.location.country}`;
        temprature.textContent = Math.round(data.current.temp_c);
        
        feelsLike.textContent = `${Math.round(data.current.feelslike_c)}°`;
        humidity.textContent = `${data.current.humidity}%`;
         wind.textContent = `${data.current.wind_kph} kph`; 
        precipitation.textContent = `${data.current.precip_mm} mm`;
        
    } catch (error) {
        alert("Something went wrong with the connection!");
        console.error("Api Error:", error);
    }
} 
searchButton.addEventListener('click', () => {
    const cityName = inputSearch.value.trim();
    if (cityName !== "") { 
        getWeatherinfo(cityName);
        inputSearch.value = ""; 
    }
});


inputSearch.addEventListener('keypress', (e) => {
    if (e.key === "Enter") {
        searchButton.click();
    }
});
window.addEventListener('DOMContentLoaded', () => {
    getWeatherinfo('Islamabad');
});
