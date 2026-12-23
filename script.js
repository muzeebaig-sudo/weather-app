function getIcon(code, isDay) {
  if (code === 0) return isDay ? "☀️" : "🌙";
  if (code <= 3) return "☁️";
  if (code <= 48) return "🌫️";
  if (code <= 67) return "🌧️";
  if (code <= 77) return "❄️";
  if (code <= 82) return "🌧️";
  if (code <= 86) return "❄️";
  return "⛈️";
}

const input = document.getElementById("city");
const btn = document.getElementById("searchBtn");
const temp = document.getElementById("temp");
const condition = document.getElementById("condition");
const icon = document.getElementById("icon");

btn.addEventListener("click", async () => {
  const city = input.value.trim();
  if (!city) {
    condition.textContent = "Pehle city likhein";
    return;
  }

  temp.textContent = "--°C";
  icon.textContent = "";
  condition.textContent = "Loading...";

  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );
    const geo = await geoRes.json();

    if (!geo.results) {
      condition.textContent = "City nahi mili";
      return;
    }

    const { latitude, longitude, name, country } = geo.results[0];

    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`
    );
   const data = await res.json();
forecast.innerHTML = "";
for (let i = 0; i < 5; i++) {
  const day = new Date(data.daily.time[i]).toLocaleDateString("en-US", {
    weekday: "short",
    timeZone: "UTC",
  });
  const max = Math.round(data.daily.temperature_2m_max[i]);
const min = Math.round(data.daily.temperature_2m_min[i]);
const icon = getIcon(data.daily.weather_code[i], 1);
forecast.innerHTML += `
  <div class="day">
    <p>${day}</p>
    <p>${icon}</p>
    <p>${max}° / ${min}°</p>
  </div>`;}
    temp.textContent = `${Math.round(data.current.temperature_2m)}°C`;
    icon.textContent = getIcon(data.current.weather_code, data.current.is_day);
    condition.textContent = `${name}, ${country} | Hawa: ${data.current.wind_speed_10m} km/h`;
  } catch (error) {
    condition.textContent = "Error aa gaya, internet check karein";
  }
});

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") btn.click();
});