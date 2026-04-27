const API_KEY = "8a9427dbaf1875d9518319e9629ecf48";
async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return;

 const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod != 200) {
      alert("City not found 😭");
      return;
    }

    document.getElementById("city").innerText = data.name;
    document.getElementById("temp").innerText = `🌡 ${data.main.temp}°C`;
    document.getElementById("desc").innerText = `☁️ ${data.weather[0].description}`;
  } catch (err) {
    alert("Error fetching weather 😭");
  }
}
// 🌸 generate petals
const sakuraContainer = document.querySelector(".sakura");

for (let i = 0; i < 20; i++) {
  const petal = document.createElement("span");

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = 5 + Math.random() * 5 + "s";
  petal.style.animationDelay = Math.random() * 5 + "s";

  sakuraContainer.appendChild(petal);
}