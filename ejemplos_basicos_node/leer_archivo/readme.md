En este ejemplo hemos renombrado index.js como index.mjs de manera que node interpreta que usa las librerias en el modo "module" (usando import) en lugar del modo commonJs "antiguo" (usando require)
Otra manera de solucionarlo seria añadiendo un package.json donde se especifique la linea    "type": "module"
