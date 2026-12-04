const statuses = document.querySelectorAll(".status");

statuses.forEach(status => {

    status.addEventListener("click", function(){

        if(this.innerHTML === "waiting"){
            this.innerHTML = "in consultation";
            this.style.color = "#e6a700";
        }

        else if(this.innerHTML === "in consultation"){
            this.innerHTML = "completed";
            this.style.color = "#3b9b6d";
        }

    });

});
// Weather API

fetch("https://api.open-meteo.com/v1/forecast?latitude=30.0444&longitude=31.2357&current_weather=true")
.then(response => response.json())
.then(data => {

    let temperature = data.current_weather.temperature;

    document.getElementById("weatherInfo").innerHTML =
    "Cairo: " + temperature + "°C";

})
.catch(error => {
    document.getElementById("weatherInfo").innerHTML =
    "Weather unavailable";
});