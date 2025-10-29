const apiKey = "331ca92302e15a439c9d10c2f72bc394";

document.getElementById("getWeather").addEventListener("click", async () => {
  const city = document.getElementById("city").value.trim();
  const country = document.getElementById("country").value.trim();
  const resultDiv = document.getElementById("weatherResult");

  // Validation
  if (!city || !country) {
    resultDiv.innerHTML = `<div class="alert alert-danger">Please enter both city and country code.</div>`;
    return;
  }

  // Build API URL
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found or invalid country code.");
    const data = await response.json();

    // Extract main weather data
    const condition = data.weather[0].main;      
    const description = data.weather[0].description; 
    const icon = data.weather[0].icon;             
    const temperature = data.main.temp;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;

    // Build display HTML
    const weatherHTML = `
      <h3 class="text-primary">${data.name}, ${data.sys.country}</h3>
      <div class="my-3">
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather icon">
        <h4 class="fw-bold">${condition}</h4>
        <p class="text-muted text-capitalize">${description}</p>
      </div>
      <p>🌡️ <strong>Temperature:</strong> ${temperature} °C</p>
      <p>💧 <strong>Humidity:</strong> ${humidity}%</p>
      <p>🌬️ <strong>Wind Speed:</strong> ${windSpeed} m/s</p>
    `;

    resultDiv.innerHTML = weatherHTML;
  } catch (error) {
    resultDiv.innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
    console.error(error);
  }
});
