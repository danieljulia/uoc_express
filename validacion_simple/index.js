import express from "express";
import usersRoutes from "./routes/users.routes.js";

const app = express();

app.use(express.json());

app.use("/api/users", usersRoutes);

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
