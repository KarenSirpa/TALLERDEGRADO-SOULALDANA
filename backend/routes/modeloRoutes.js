// backend/routes/modeloRoutes.js
const express = require('express');
const router = express.Router();
const modeloController = require('../controllers/modeloController');

// <--- NUEVA IMPORTACIÓN: Middleware de Multer
const upload = require('../middlewares/upload'); // Correcto: importa tu middleware de Multer

// Ruta para crear modelo con todos sus datos y fotos
router.post('/', upload.array('fotos', 10), modeloController.createModelo);

// Rutas principales de modelos
router.get('/', modeloController.getAllModelos);
router.get('/:id', modeloController.getModeloById);
router.put('/:id', modeloController.updateModelo);
router.delete('/:id', modeloController.deleteModelo);

module.exports = router;