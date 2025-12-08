import 'dotenv/config';
import express from "express";
import mongoose from "mongoose";
import movieRoutes from "./routes/movieRoutes.js";

const app = express();

// middleware para leer JSON
app.use(express.json());

// conectar con MongoDB
mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
})
  .then(() => console.log("MongoDB conectado ✓"))
  .catch(err => {
    console.error("Error conectando a MongoDB:", err.message);
    console.error("URI:", process.env.MONGO_URI);
  });

// prefijo de las APIs
app.use("/api/v1/movies", movieRoutes);

app.listen(3000, () => {
  console.log("Servidor escuchando en http://localhost:3000");
});
