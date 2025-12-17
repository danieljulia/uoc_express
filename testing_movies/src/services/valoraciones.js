// Simula una API externa de valoraciones (por ejemplo IMDB)
const obtenerValoracionExterna = async (titulo) => {
    // Esto simula una llamada a una API externa
    // En producción sería: await fetch(`https://api.imdb.com/ratings/${titulo}`)
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                titulo: titulo,
                rating: 8.5,
                votos: 15000
            });
        }, 100);
    });
};

module.exports = {
    obtenerValoracionExterna
};
