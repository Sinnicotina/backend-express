import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(express.json());

mongoose
  .connect(process.env.mongo_uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("¡Conectado a MongoDB Atlas!"))
  .catch((err) => console.error("Error al conectar:", err));

const usuarioSchema = new mongoose.Schema({
  nombre: String,
  email: String,
  edad: Number,
});
const Usuario = mongoose.model("Usuario", usuarioSchema,'user');

app.get("/api/usuarios", async (req, res) => {
  const usuarios = await Usuario.find();
  res.json(usuarios);
});

app.post("/api/usuarios", async (req, res) => {
  const usuario = new Usuario(req.body);
  await usuario.save();
  res.json(usuario);
});

app.listen(process.env.PORT, () => {
  console.log(`Servidor activo en puerto ${process.env.PORT}`);
});
