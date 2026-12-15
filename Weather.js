    //API Key and API Url
    const apiKey = "d0cc979c60444985bd9181352261312";
    const apiUrl = "https://api.weatherapi.com/v1/current.json";

    //All html elements in js
    const searchBox = document.querySelector(".search input");
    const searchBtn = document. querySelector(".search button");
    const weatherIcon = document.querySelector(".weather-icon");

    //From API function to collect the data
    async function checkWeather(city){
        const response = await fetch(`${apiUrl}?key=${apiKey}&q=${city}`);
        const data = await response.json();

        //Set the Live Data in html class
        document.querySelector(".city").innerHTML = data.location.name;
        document.querySelector(".temp").innerHTML = Math.round(data.current.temp_c) + "°c";
        document.querySelector(".humidity").innerHTML = data.current.humidity + "%";
        document.querySelector(".wind").innerHTML = data.current.wind_kph + "km/h";

        //Changing icons based on weather
        const condition = data.current.condition.text.toLowerCase();

        if (condition.includes("cloud") || condition.includes("overcast")) {
            weatherIcon.src = "clouds.png";
        }else if (condition.includes("clear") || condition.includes("sunny")) {
            weatherIcon.src = "clear.png";
        }else if (condition.includes("rain") || condition.includes("drizzle")) {
            weatherIcon.src = "rainy-day.png";
        }else if (condition.includes("mist") || condition.includes("fog")) {
            weatherIcon.src = "mist.png";
        }
        else{
            weatherIcon.src = "clouds.png";
        }   
    }

    //Clicking the search button will triger the function
    searchBtn.addEventListener("click", () =>{
        checkWeather(searchBox.value);
    });

    //Also clicking the Enter key will trigger the function
    searchBox.addEventListener("keypress", (event)=>{
        if(event.key === "Enter"){
            checkWeather(searchBox.value);
        }
    });

