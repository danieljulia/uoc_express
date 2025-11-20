Ejemplo de servidor y api sencillo dividido el módulo de rutas y el de controladores.


Para ejecutarlo: node server.js

server.js utiliza app.js para arrancar el servidor.
app.js a su vez usa las rutas definidas en routes.js
y routes.js usa los controladores definidos en controllers.js


GET http://localhost:3000/api/users  
Devuelve un array de usuarios.

POST http://localhost:3000/api/users  
Crea un usuario nuevo.
en el body hay que colocar el objeto user, por ejemplo:
{
    "name": "Pepe",
    "email": "pepe@pepe.com"
}