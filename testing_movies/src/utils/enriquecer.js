const { obtenerValoracionExterna } = require('../services/valoraciones');

// Función que usa el servicio externo
async function enriquecerPelicula(pelicula) {
    const valoracion = await obtenerValoracionExterna(pelicula.titulo);
    return {
        ...pelicula,
        ratingExterno: valoracion.rating,
        votos: valoracion.votos
    };
}

module.exports = {
    enriquecerPelicula
};
