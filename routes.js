
const express = require("express");
const router = express.Router();
const tareas = require("./data");

router.get("/", (req, res) => {
  res.status(200).json(tareas);
});

router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const tarea = tareas.find((t) => t.id === id);
  if (!tarea) {
    return res.status(404).json({ error: "Tarea no encontrada." });
  }
  res.status(200).json(tarea);
});

router.post("/", (req, res) => {
  const { titulo, descripcion, completada } = req.body;
  if (!titulo || titulo.trim() === "") {
    return res.status(400).json({ error: "El campo 'titulo' es obligatorio." });
  }
  if (!descripcion || descripcion.trim() === "") {
    return res.status(400).json({ error: "El campo 'descripcion' es obligatorio." });
  }
  if (completada === undefined || typeof completada !== "boolean") {
    return res.status(400).json({ error: "El campo 'completada' debe ser boolean (true/false)." });
  }
  const nuevaTarea = {
    id: tareas.length + 1,
    titulo: titulo.trim(),
    descripcion: descripcion.trim(),
    completada
  };
  tareas.push(nuevaTarea);
  res.status(201).json({ mensaje: "Tarea creada exitosamente.", tarea: nuevaTarea });
});

router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = tareas.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Tarea no encontrada." });
  }
  const { titulo, descripcion, completada } = req.body;
  if (titulo !== undefined && typeof titulo !== "string") {
    return res.status(400).json({ error: "El campo 'titulo' debe ser texto." });
  }
  if (descripcion !== undefined && typeof descripcion !== "string") {
    return res.status(400).json({ error: "El campo 'descripcion' debe ser texto." });
  }
  if (completada !== undefined && typeof completada !== "boolean") {
    return res.status(400).json({ error: "El campo 'completada' debe ser boolean." });
  }
  if (titulo !== undefined) tareas[index].titulo = titulo.trim();
  if (descripcion !== undefined) tareas[index].descripcion = descripcion.trim();
  if (completada !== undefined) tareas[index].completada = completada;
  res.status(200).json({ mensaje: "Tarea actualizada exitosamente.", tarea: tareas[index] });
});

router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = tareas.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Tarea no encontrada." });
  }
  const tareaEliminada = tareas.splice(index, 1)[0];
  res.status(200).json({ mensaje: "Tarea eliminada exitosamente.", tarea: tareaEliminada });
});

module.exports = router;