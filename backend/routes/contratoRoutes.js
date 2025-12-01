const express = require('express');
const router = express.Router();
const ContratoController = require('../controllers/contratoController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

// Crear un nuevo contrato
router.post('/', ContratoController.crear);

// Obtener contratos por cliente
router.get('/cliente/:clienteId', ContratoController.obtenerPorCliente);

// Finalizar un contrato
router.put('/:contratoId/finalizar', ContratoController.finalizarContrato);

// Obtener modelos disponibles
router.get('/modelos-disponibles', ContratoController.obtenerModelosDisponibles);

// Finalizar una modelo específica de un contrato
router.put('/:contratoId/modelos/:contratoModeloId/finalizar', (req, res) => {
    // Asegurémonos de que el contratoModeloId esté disponible en los parámetros
    req.params.contratoModeloId = req.params.contratoModeloId;
    ContratoController.finalizarModelo(req, res);
});

module.exports = router;