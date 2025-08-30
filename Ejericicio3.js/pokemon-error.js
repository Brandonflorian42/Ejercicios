const fetch = require('node-fetch'); // Para Node.js
const pokemon = "pikachuuuu"; // Pokémon que no existe

fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
  .then(response => {
    if (!response.ok) {
      throw new Error(`No se encontró el Pokémon '${pokemon}'`);
    }
    return response.json();
  })
  .then(data => {
    console.log(`Pokémon encontrado: ${data.name}`);
  })
  .catch(error => {
    console.log("Error:", error.message);
  });
