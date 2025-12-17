const { enriquecerPelicula } = require('../src/utils/enriquecer');
const valoracionesService = require('../src/services/valoraciones');

// Mock del servicio externo
jest.mock('../src/services/valoraciones');

describe('Tests con mocking de servicios externos', () => {

    beforeEach(() => {
        // Limpiar mocks antes de cada test
        jest.clearAllMocks();
    });

    test('enriquecerPelicula debe añadir datos externos', async () => {
        // Configurar el mock para retornar datos específicos
        valoracionesService.obtenerValoracionExterna.mockResolvedValue({
            titulo: "Inception",
            rating: 9.0,
            votos: 20000
        });

        const pelicula = {
            id: 1,
            titulo: "Inception",
            director: "Nolan",
            anio: 2010
        };

        const peliculaEnriquecida = await enriquecerPelicula(pelicula);

        // Verificar que se llamó al servicio
        expect(valoracionesService.obtenerValoracionExterna).toHaveBeenCalledWith("Inception");
        expect(valoracionesService.obtenerValoracionExterna).toHaveBeenCalledTimes(1);

        // Verificar los datos enriquecidos
        expect(peliculaEnriquecida.ratingExterno).toBe(9.0);
        expect(peliculaEnriquecida.votos).toBe(20000);
        expect(peliculaEnriquecida.titulo).toBe("Inception");
    });

    test('debe manejar errores del servicio externo', async () => {
        // Simular que el servicio externo falla
        valoracionesService.obtenerValoracionExterna.mockRejectedValue(
            new Error('API no disponible')
        );

        const pelicula = {
            id: 1,
            titulo: "Inception",
            director: "Nolan"
        };

        // Verificar que se propaga el error
        await expect(enriquecerPelicula(pelicula)).rejects.toThrow('API no disponible');
    });

    test('mock puede retornar diferentes valores en llamadas sucesivas', async () => {
        // Primera llamada retorna un valor
        valoracionesService.obtenerValoracionExterna
            .mockResolvedValueOnce({
                titulo: "Inception",
                rating: 8.8,
                votos: 15000
            })
            // Segunda llamada retorna otro valor
            .mockResolvedValueOnce({
                titulo: "The Matrix",
                rating: 8.7,
                votos: 18000
            });

        const pelicula1 = { titulo: "Inception" };
        const pelicula2 = { titulo: "The Matrix" };

        const resultado1 = await enriquecerPelicula(pelicula1);
        const resultado2 = await enriquecerPelicula(pelicula2);

        expect(resultado1.ratingExterno).toBe(8.8);
        expect(resultado2.ratingExterno).toBe(8.7);
        expect(valoracionesService.obtenerValoracionExterna).toHaveBeenCalledTimes(2);
    });
});
