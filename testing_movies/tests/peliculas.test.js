const {
    calcularDuracionTotal,
    filtrarPorAnio,
    promedioRating,
    actorEnPelicula
} = require('../src/utils/peliculas');

describe('Tests unitarios de funciones de películas', () => {
    
    const peliculasTest = [
        { id: 1, titulo: "Inception", anio: 2010, rating: 8.8, duracion: 148, actores: ["DiCaprio", "Hardy"] },
        { id: 2, titulo: "The Matrix", anio: 1999, rating: 8.7, duracion: 136, actores: ["Reeves", "Moss"] },
        { id: 3, titulo: "Interstellar", anio: 2014, rating: 8.6, duracion: 169, actores: ["McConaughey"] }
    ];

    test('calcularDuracionTotal debe sumar todas las duraciones', () => {
        const total = calcularDuracionTotal(peliculasTest);
        expect(total).toBe(453); // 148 + 136 + 169
    });

    test('calcularDuracionTotal con array vacío debe retornar 0', () => {
        expect(calcularDuracionTotal([])).toBe(0);
    });

    test('filtrarPorAnio debe retornar películas del año especificado', () => {
        const peliculas2010 = filtrarPorAnio(peliculasTest, 2010);
        expect(peliculas2010).toHaveLength(1);
        expect(peliculas2010[0].titulo).toBe("Inception");
    });

    test('filtrarPorAnio sin resultados debe retornar array vacío', () => {
        const peliculas2025 = filtrarPorAnio(peliculasTest, 2025);
        expect(peliculas2025).toHaveLength(0);
    });

    test('promedioRating debe calcular el promedio correcto', () => {
        const promedio = promedioRating(peliculasTest);
        expect(promedio).toBeCloseTo(8.7, 1); // (8.8 + 8.7 + 8.6) / 3
    });

    test('promedioRating con array vacío debe retornar 0', () => {
        expect(promedioRating([])).toBe(0);
    });

    test('actorEnPelicula debe encontrar actor en el reparto', () => {
        const pelicula = peliculasTest[0];
        expect(actorEnPelicula(pelicula, "DiCaprio")).toBe(true);
        expect(actorEnPelicula(pelicula, "Hardy")).toBe(true);
        expect(actorEnPelicula(pelicula, "Reeves")).toBe(false);
    });
});
