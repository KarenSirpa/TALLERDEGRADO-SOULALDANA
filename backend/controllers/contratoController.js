const ContratoModel = require('../models/contratoModel');

class ContratoController {
    static async crear(req, res) {
        try {
            const contratoData = req.body;
            const contratoId = await ContratoModel.crear(contratoData);
            res.json({ success: true, id: contratoId });
        } catch (error) {
            console.error('Error al crear contrato:', error);
            res.status(500).json({ 
                success: false, 
                message: 'Error al crear el contrato' 
            });
        }
    }

    static async obtenerPorCliente(req, res) {
        try {
            const { clienteId } = req.params;
            const contratos = await ContratoModel.obtenerPorCliente(clienteId);
            res.json({ success: true, contratos });
        } catch (error) {
            console.error('Error al obtener contratos:', error);
            res.status(500).json({ 
                success: false, 
                message: 'Error al obtener los contratos' 
            });
        }
    }

    static async finalizarContrato(req, res) {
        try {
            const { contratoId } = req.params;
            await ContratoModel.finalizarContrato(contratoId);
            res.json({ success: true });
        } catch (error) {
            console.error('Error al finalizar contrato:', error);
            res.status(500).json({ 
                success: false, 
                message: 'Error al finalizar el contrato' 
            });
        }
    }

    static async finalizarModelo(req, res) {
        try {
            // Usamos contratoModeloId en lugar del ID del modelo
            const { contratoModeloId } = req.params;
            
            if (!contratoModeloId) {
                return res.status(400).json({
                    success: false,
                    message: 'ID del registro contrato_modelo no proporcionado'
                });
            }
            
            await ContratoModel.finalizarModelo(contratoModeloId);
            res.json({ success: true });
        } catch (error) {
            console.error('Error al finalizar modelo:', error);
            res.status(500).json({ 
                success: false, 
                message: 'Error al finalizar la modelo del contrato' 
            });
        }
    }

    static async obtenerModelosDisponibles(req, res) {
        try {
            const modelos = await ContratoModel.obtenerModelosDisponibles();
            res.json({ success: true, modelos });
        } catch (error) {
            console.error('Error al obtener modelos disponibles:', error);
            res.status(500).json({ 
                success: false, 
                message: 'Error al obtener las modelos disponibles' 
            });
        }
    }
}

module.exports = ContratoController;