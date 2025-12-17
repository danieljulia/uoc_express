import fs from 'fs';

// Leer el archivo ejemplo.txt
fs.readFile('ejemplo.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});
