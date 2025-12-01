const express = require('express');
const router = express.Router();
const solicitudController = require('../controllers/solicitudController');
const authMiddleware = require('../middlewares/authMiddleware');

// Todas las rutas requieren autenticación
router.use(authMiddleware);

// Obtener todas las solicitudes
router.get('/', solicitudController.getAllSolicitudes);

// Aceptar una solicitud
router.put('/:id/aceptar', solicitudController.aceptarSolicitud);

// Rechazar una solicitud
router.put('/:id/rechazar', solicitudController.rechazarSolicitud);

// Eliminar una solicitud
router.delete('/:id', solicitudController.eliminarSolicitud);

module.exports = router;