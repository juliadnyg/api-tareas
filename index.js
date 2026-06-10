const express = require("express");
const tareasRouter = require("./routes");
const app = express();
const PORT = 3000;
app.use(express.json());
app.use("/tareas", tareasRouter);
app.get("/", (req, res) => { res.status(200).json({ mensaje: "API de Tareas", version: "1.0.0" }); });
app.use((req, res) => { res.status(404).json({ error: "Ruta no encontrada." }); });
app.listen(PORT, () => { console.log(`Servidor corriendo en http://localhost:${PORT}`); });
