const fetch = require('node-fetch'); // Si usas Node.js, instala node-fetch

async function translateToYoda(text) {
  const response = await fetch('https://api.funtranslations.com/translate/yoda.json', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: `text=${encodeURIComponent(text)}`
  });

  const data = await response.json();
  if (data.contents && data.contents.translated) {
    console.log('Traducción Yoda:', data.contents.translated);
  } else {
    console.log('Error o límite alcanzado:', data);
  }
}

translateToYoda('You must learn the ways of the force');
