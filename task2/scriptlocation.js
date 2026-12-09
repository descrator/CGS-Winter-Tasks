const backForm = document.querySelector('#back');
const result = document.querySelector('#result');
import weatherCodes from './wmo.json' with { type: 'json' };

backForm.addEventListener('submit', (event) => {
    event.preventDefault(); 
    window.location.href = 'index.html';
});



async function getWeather(latitude, longitude){
    result.textContent = "Loading...";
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

function onSuccess(position){
    console.log(position.coords.latitude, position.coords.longitude);
    getWeather(position.coords.latitude, position.coords.longitude)
}

function onError(error){
    result.innerHTML = "<p>Problem Fetching your Live Location: " +  error.message +  "</p>"
    result.innerHTML += "<p>Please make sure you're allowing the browser to access your location</p>";
}

navigator.geolocation.getCurrentPosition(onSuccess, onError);
