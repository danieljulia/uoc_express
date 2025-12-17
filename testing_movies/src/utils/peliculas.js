// Calcula la duración total de una lista de películas
function calcularDuracionTotal(peliculas) {
    return peliculas.reduce((total, pelicula) => total + pelicula.duracion, 0);
}

// Filtra películas por año
function filtrarPorAnio(peliculas, anio) {
    return peliculas.filter(pelicula => pelicula.anio === anio);
}

// Obtiene el promedio de rating
function promedioRating(peliculas) {
    if (peliculas.length === 0) return 0;
    const suma = peliculas.reduce((total, pelicula) => total + pelicula.rating, 0);
    return suma / peliculas.length;
}

// Busca actor en el reparto
function actorEnPelicula(pelicula, nombreActor) {
    return pelicula.actores.includes(nombreActor);
}

module.exports = {
    calcularDuracionTotal,
    filtrarPorAnio,
    promedioRating,
    actorEnPelicula
};
