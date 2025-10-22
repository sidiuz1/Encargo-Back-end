const express = require("express");
const router = express.Router();
let productos = require("./data");

router.get("/productos", (req, res) => {
  res.json(productos);
});

router.post("/productos", (req, res) => {
  const { nombre, precio, categoria } = req.body;
  if (!nombre || !precio || typeof precio !== "number") {
    return res.status(400).json({ error: "Campos inválidos o faltantes" });
  }
  const nuevoProducto = {
    id: productos.length + 1,
    nombre,
    precio,
    categoria: categoria || "Sin categoría"
  };
  productos.push(nuevoProducto);
  res.status(201).json(nuevoProducto);
});

router.put("/productos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre, precio, categoria } = req.body;
  const producto = productos.find(p => p.id === id);
  if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
  if (precio && typeof precio !== "number") return res.status(400).json({ error: "El precio debe ser numérico" });
  if (nombre) producto.nombre = nombre;
  if (precio) producto.precio = precio;
  if (categoria) producto.categoria = categoria;
  res.json(producto);
});

router.delete("/productos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = productos.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ error: "Producto no encontrado" });
  const eliminado = productos.splice(index, 1);
  res.json({ mensaje: "Producto eliminado", eliminado });
});

module.exports = router;