const weather = document.getElementById("weatherText");
const btnRefreshWeather = document.getElementById("btnRefreshWeather");
const url = "https://api.open-meteo.com/v1/forecast?latitude=41.57&longitude=24.70&current=temperature_2m,wind_speed_10m,weather_code";

const WEATHER_CODES_BG = {
  0: "Ясно небе",
  1: "Предимно ясно",
  2: "Променлива облачност",
  3: "Облачно",
  45: "Мъгла",
  48: "Скрежна мъгла",
  51: "Слаб ръмеж",
  61: "Слаб дъжд",
  63: "Умерен дъжд",
  65: "Силен дъжд",
  71: "Слаб снеговалеж",
  73: "Умерен снеговалеж",
  75: "Силен снеговалеж",
  80: "Краткотраен дъжд",
  95: "Гръмотевична буря"
};

fetchData();
async function fetchData() {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Could not fetch resource!");
        }
        const data = await response.json();
        const current = data?.current;
        weather.textContent = data.current;
        const condition = WEATHER_CODES_BG[current.weather_code] || `Код ${current.weather_code}`;
        weather.textContent = `${current.time} : ${current.temperature_2m}°C | Вятър: ${current.wind_speed_10m} km/h | ${condition}`;
    } catch (error) {
        weather.textContent = 'Could not fetch resource!';
    }
}
if (btnRefreshWeather) {
    btnRefreshWeather.addEventListener("click",() => fetchData());
}