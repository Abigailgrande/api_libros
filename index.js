// ===========================
// 📚 API DE LIBROS - Node.js + Express
// ===========================

const express = require("express");
const cors = require("cors");

const app = express();
const port = 3000;

// ===========================
// 🧩 MIDDLEWARE
// ===========================
app.use(cors());
app.use(express.json());

// ===========================
// 💾 DATOS SIMULADOS (en memoria)
// ===========================
let libros = [
  { id: 1, nombre: "Cien años de soledad", anio: 1967 },
  { id: 2, nombre: "Don Quijote de la Mancha", anio: 1605 },
  { id: 3, nombre: "El principito", anio: 1943 },
  { id: 4, nombre: "La sombra del viento", anio: 2001 }
];

// ===========================
// 🔹 RUTAS REST
// ===========================

// ✅ 1. Obtener todos los libros
app.get("/api/libros", (req, res) => {
  res.status(200).json({
    total: libros.length,
    libros
  });
});

// ✅ 2. Buscar libros por nombre (?nombre=...)
app.get("/api/libros/buscar", (req, res) => {
  const nombre = req.query.nombre?.trim().toLowerCase();

  if (!nombre) {
    return res.status(400).json({
      error: true,
      mensaje: "Debe proporcionar un parámetro de búsqueda (?nombre=)."
    });
  }

  const resultados = libros.filter(libro =>
    libro.nombre.toLowerCase().includes(nombre)
  );

  if (resultados.length === 0) {
    return res.status(404).json({
      error: true,
      mensaje: `No se encontraron libros que coincidan con '${nombre}'.`
    });
  }

  res.status(200).json({
    total: resultados.length,
    resultados
  });
});

// ✅ 3. Obtener un libro por ID
app.get("/api/libros/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const libro = libros.find(l => l.id === id);

  if (!libro) {
    return res.status(404).json({
      error: true,
      mensaje: `No existe un libro con ID ${id}.`
    });
  }

  res.status(200).json(libro);
});

// ✅ 4. Agregar un nuevo libro
app.post("/api/libros", (req, res) => {
  const { nombre, anio } = req.body;

  // Validaciones
  if (!nombre || !anio) {
    return res.status(400).json({
      error: true,
      mensaje: "Los campos 'nombre' y 'anio' son obligatorios."
    });
  }

  if (typeof anio !== "number" || anio < 0) {
    return res.status(400).json({
      error: true,
      mensaje: "El campo 'anio' debe ser un número válido."
    });
  }

  const nuevoLibro = {
    id: libros.length > 0 ? libros[libros.length - 1].id + 1 : 1,
    nombre,
    anio
  };

  libros.push(nuevoLibro);

  res.status(201).json({
    mensaje: "Libro agregado correctamente.",
    libro: nuevoLibro
  });
});

// ✅ 5. Actualizar un libro existente
app.put("/api/libros/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre, anio } = req.body;

  const index = libros.findIndex(l => l.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: true,
      mensaje: `No se encontró ningún libro con ID ${id}.`
    });
  }

  if (!nombre || !anio) {
    return res.status(400).json({
      error: true,
      mensaje: "Debe proporcionar 'nombre' y 'anio' para actualizar."
    });
  }

  libros[index] = { id, nombre, anio };

  res.status(200).json({
    mensaje: "Libro actualizado correctamente.",
    libro: libros[index]
  });
});

// ✅ 6. Eliminar un libro
app.delete("/api/libros/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const libro = libros.find(l => l.id === id);

  if (!libro) {
    return res.status(404).json({
      error: true,
      mensaje: `No se encontró ningún libro con ID ${id}.`
    });
  }

  libros = libros.filter(l => l.id !== id);

  res.status(200).json({
    mensaje: "Libro eliminado correctamente.",
    eliminado: libro
  });
});

// ===========================
// 🚀 SERVIDOR
// ===========================
app.listen(port, () => {
  console.log(`✅ Servidor corriendo en: http://localhost:${port}/api/libros`);
});

