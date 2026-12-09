const form = document.querySelector('#question');
const backForm = document.querySelector('#back');
const result = document.querySelector('#result');
import weatherCodes from './wmo.json' with { type: 'json' };

backForm.addEventListener('submit', (event) => {
    event.preventDefault(); 
    window.location.href = 'index.html';
});

async function getWeather(latitude, longitude){
    result.textContent = "Loading Weather Information...";
    try{
        let promise = fetch('https://api.open-meteo.com/v1/forecast?latitude=' + latitude + '&longitude=' + longitude + '&current=temperature_2m,wind_speed_10m,weather_code');
        let res = await promise;
        if (!res.ok) throw new Error("Request failed with status " + res.status);
        const data = await res.json();
        result.innerHTML = "<p>Coordinates: (" + latitude + ", " + longitude + ")</p>"; 
        result.innerHTML += "<p>Temperature: " + data["current"]["temperature_2m"] + " " + data["current_units"]["temperature_2m"] + "</p>";
        result.innerHTML += "<p>Wind Speed: " + data["current"]["wind_speed_10m"] + " " + data["current_units"]["wind_speed_10m"] + "</p>";
        result.innerHTML += "<p> Conditions: " + weatherCodes[data["current"]["weather_code"]] + "</p>";
        
    } catch{
        result.textContent = "Could not load weather: " + err.message;
    }
}

async function getCityWeather(city){
    result.innerHTML = 'Loading City Information...';
    try{
        let promise = fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + city + '&count=1');
        let res = await promise;
        if (!res.ok) throw new Error("Request failed with status " + res.status);
        const data = await res.json();
        if(Object.keys(data).length == 1){
            result.innerHTML = "<p>Error fetching Weather data by city name. </p>";
            result.innerHTML += "<p>Please ensure that " + city + " is a valid city name. </p>";
        } else{
            getWeather(data["results"][0]["latitude"], data["results"][0]["longitude"]);
        }
    } catch{
        result.textContent = "Could not load weather: " + err.message;
    }
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const entry = new FormData(form);
    const city = entry.get('cityName');
    getCityWeather(city);
});
