// ejercicio2.js
// Si usas Node < 18, descomenta esta línea:
// const fetch = require("node-fetch");

const API_KEY = "441a436ed57eb82afdacdb80d98e2642"; //  pega aquí tu clave de OpenWeatherMap
const ciudad = "Guatemala";

async function obtenerClima() {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    if (!data.main) {
      console.error('Respuesta inesperada de la API:', data);
      return;
    }
    // Temperatura viene en Kelvin
    const tempKelvin = data.main.temp;
    const tempCelsius = (tempKelvin - 273.15).toFixed(2);

    console.log(`🌍 Ciudad: ${data.name}`);
    console.log(`🌡️ Temperatura: ${tempCelsius} °C`);
    console.log(`💧 Humedad: ${data.main.humidity}%`);
    console.log(`☁️ Clima: ${data.weather[0].description}`);
  } catch (error) {
    console.error("Error al obtener el clima:", error.message);
  }
}

obtenerClima();
