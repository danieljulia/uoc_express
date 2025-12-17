const request = require("supertest");
const app = require("../src/app");

describe("Tests de endpoints de actores", () => {

    describe("GET /actores", () => {
        it("debe retornar lista de actores", async () => {
            const res = await request(app).get("/actores");

            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBe(true);
        });
    });

    describe("GET /actores/:id", () => {
        it("debe retornar un actor específico", async () => {
            const res = await request(app).get("/actores/1");

            expect(res.status).toBe(200);
            expect(res.body.nombre).toBe("DiCaprio");
            expect(res.body.peliculas).toContain("Inception");
        });

        it("debe retornar 404 si el actor no existe", async () => {
            const res = await request(app).get("/actores/999");

            expect(res.status).toBe(404);
            expect(res.body.error).toBe("Actor no encontrado");
        });
    });

    describe("GET /buscar", () => {
        it("debe buscar películas por director", async () => {
            const res = await request(app)
                .get("/buscar")
                .query({ director: "Nolan" });

            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBe(true);
            expect(res.body.length).toBeGreaterThan(0);
            expect(res.body[0].director).toBe("Nolan");
        });

        it("debe retornar 400 si falta el parámetro director", async () => {
            const res = await request(app).get("/buscar");

            expect(res.status).toBe(400);
            expect(res.body.error).toBe("Parámetro director requerido");
        });
    });
});
