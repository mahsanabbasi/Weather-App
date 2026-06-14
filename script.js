const API_KEY = "79410d450232f437c0a0603a426b2e45";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

class WeatherApp {
  constructor() {
    this.cityInput = document.getElementById("cityInput");
    this.searchBtn = document.getElementById("searchBtn");
    this.errorMsg = document.getElementById("errorMsg");
    this.weatherCard = document.getElementById("weatherCard");
    this.forecastContainer = document.getElementById("forecastContainer");
    if (this.cityInput.value ==="")
      {
        this.cityInput.value = "Karachi";
      }
    

    // Event listener bind karo
    this.searchBtn.addEventListener("click", this.handleSearch.bind(this))
    this.cityInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter")
      {
        this.handleSearch();
      }
    })
    this.fetchWeather("Karachi");
   
  }
 

  handleSearch() {
    const city = this.cityInput.value.trim();
    if (!city) {
      this.showError("Please enter a city name!");
      return;
    }
    this.fetchWeather(city);
  }

  showError(msg) {
    this.errorMsg.textContent = msg;
    this.errorMsg.classList.remove("hidden");
    this.weatherCard.classList.add("hidden");
    this.forecastContainer.classList.add("hidden");
  }

  hideError() {
    this.errorMsg.classList.add("hidden");
  }

 async fetchWeather(city) {
  try {
    const url = `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();


    // Step 4 — agar city nahi mili
    if (data.cod !== 200) {
      this.showError("City not found. Try again!");
      return;
    }

    // Step 5 — sab theek hai
    this.hideError();
    this.displayWeather(data);
    this.fetchForecast(city);

  } catch (error) {
    this.showError("Something went wrong. Check internet!");
    console.log(error);
  }
}
displayWeather(data)
{
   const dt = data.dt;
   const date = new Date(dt * 1000).toLocaleDateString('en-US', {
  weekday: 'long',  // "Monday"
  month: 'long',    // "January"
  day: 'numeric'    // "14"
});

const icon = data.weather[0].icon;
const iconURL = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  const weatherIcon = document.getElementById('weatherIcon');
  weatherIcon.src = iconURL;
  weatherIcon.alt = data.weather[0].description; 

  document.getElementById("cityName"). innerText = data.name;
  document.getElementById('temp').textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById('humidity').textContent = `💧 Humidity: ${data.main.humidity}%`;
  document.getElementById('date').textContent = date;
  document.getElementById('wind').textContent = `💨 Wind: ${data.wind.speed} m/s`;
  // displayWeather mein ye line missing hai:
document.getElementById('condition').textContent = data.weather[0].description; 
  
   this.weatherCard.classList.remove("hidden");
}
async fetchForecast(city){
  try{
  const response = await fetch(`${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`)
  const data = await response.json();
  console.log(data);

      if (data.cod !== "200") {
      this.showError("City not found. Try again!");
      return;
    }

    // Step 5 — sab theek hai
    this.hideError();
    this.displayForecast(data);

  }catch(error){
    this.showError("Something went wrong. Check internet!");
    console.log(error);

  }
}
displayForecast(data) {
  // Step 1 — sirf 5 entries lo
  const daily = data.list.filter(item => item.dt_txt.includes("12:00:00"));

  // Step 2 — pehle clear karo
  const forecastCards = document.getElementById('forecastCards');
  forecastCards.innerHTML = "";

  // Step 3 — har din ka card banao
  daily.forEach(item => {
    const { dt, main: { temp }, weather } = item;
    const { icon, description } = weather[0];

    // Din ka naam
    const day = new Date(dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });

    // Icon URL
    const iconUrl = `https://openweathermap.org/img/wn/${icon}.png`;

    // Card banao
    const card = document.createElement('div');
    card.classList.add('forecast-card');
    card.innerHTML = `
      <p>${day}</p>
      <img src="${iconUrl}" alt="${description}">
      <p class="fc-temp">${Math.round(temp)}°C</p>
    `;

    // Append karo
    forecastCards.appendChild(card);
  });

  // Step 4 — forecast dikhao
  this.forecastContainer.classList.remove('hidden');
}

}

// App start karo
const app = new WeatherApp();