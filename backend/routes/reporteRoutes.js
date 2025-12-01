const express = require('express');
const router = express.Router();
const ReporteController = require('../controllers/reporteController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

// Obtener estadísticas generales
router.get('/estadisticas', ReporteController.getEstadisticasGenerales);

module.exports = router;