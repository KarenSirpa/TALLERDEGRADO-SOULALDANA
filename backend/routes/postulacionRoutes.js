const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const postulacionController = require('../controllers/postulacionController');

// Ruta para crear postulación con todos sus datos y fotos
router.post('/', upload.array('fotos', 10), postulacionController.crearPostulacion);

module.exports = router;