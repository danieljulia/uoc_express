const request = require("supertest");
const app = require("../src/app");

describe("Tests de endpoints de películas", () => {

    describe("GET /peliculas", () => {
        it("debe responder con status 200 y lista de películas", async () => {
            const res = await request(app).get("/peliculas");

            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBe(true);
            expect(res.body.length).toBeGreaterThan(0);
        });

        it("debe retornar películas con las propiedades correctas", async () => {
            const res = await request(app).get("/peliculas");
 
            expect(res.body[0]).toHaveProperty("id");
            expect(res.body[0]).toHaveProperty("titulo");
            expect(res.body[0]).toHaveProperty("director");
            expect(res.body[0]).toHaveProperty("anio");
        });
    });

    describe("GET /peliculas/:id", () => {
        it("debe retornar una película específica", async () => {
            const res = await request(app).get("/peliculas/1");

            expect(res.status).toBe(200);
            expect(res.body.id).toBe(1);
            expect(res.body.titulo).toBe("Inception");
        });

        it("debe retornar 404 si la película no existe", async () => {
            const res = await request(app).get("/peliculas/999");

            expect(res.status).toBe(404);
            expect(res.body.error).toBe("Película no encontrada");
        });
    });

    describe("POST /peliculas", () => {
        it("debe crear una nueva película", async () => {
            const nuevaPelicula = {
                titulo: "The Dark Knight",
                director: "Nolan",
                anio: 2008,
                rating: 9.0,
                duracion: 152,
                actores: ["Bale", "Ledger"]
            };

            const res = await request(app)
                .post("/peliculas")
                .send(nuevaPelicula);

            expect(res.status).toBe(201);
            expect(res.body.titulo).toBe("The Dark Knight");
            expect(res.body).toHaveProperty("id");
        });

        it("debe retornar 400 si faltan campos obligatorios", async () => {
            const peliculaIncompleta = {
                anio: 2020
            };

            const res = await request(app)
                .post("/peliculas")
                .send(peliculaIncompleta);

            expect(res.status).toBe(400);
            expect(res.body.error).toBe("Título y director son obligatorios");
        });
    });

    describe("DELETE /peliculas/:id", () => {
        it("debe eliminar una película existente", async () => {
            const res = await request(app).delete("/peliculas/2");

            expect(res.status).toBe(200);
            expect(res.body.mensaje).toBe("Película eliminada");
        });

        it("debe retornar 404 si la película no existe", async () => {
            const res = await request(app).delete("/peliculas/999");

            expect(res.status).toBe(404);
            expect(res.body.error).toBe("Película no encontrada");
        });
    });
});
