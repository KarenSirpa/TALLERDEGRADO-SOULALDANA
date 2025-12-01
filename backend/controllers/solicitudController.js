const SolicitudModel = require('../models/SolicitudModel');
const { format } = require('date-fns');
const db = require('../config/db');
const { enviarCorreoAceptacion } = require('../utils/emailService');

exports.getAllSolicitudes = async (req, res) => {
    try {
        const query = `
            SELECT s.*, 
                   CONCAT(m.nombres, ' ', m.apellido_paterno, ' ', m.apellido_materno) as nombre_completo,
                   cm.celular, cm.email_contacto, m.fecha_nacimiento,
                   GROUP_CONCAT(DISTINCT fm.url_foto SEPARATOR '|') as fotos_book
            FROM solicitudes s
            JOIN modelos m ON s.modelo_id = m.id
            LEFT JOIN contacto_modelo cm ON m.id = cm.modelo_id
            LEFT JOIN fotos_modelo fm ON m.id = fm.modelo_id
            GROUP BY s.id, m.id, cm.id
            ORDER BY s.fecha DESC
        `;
        const [solicitudes] = await db.execute(query);
        
        // Formatear los datos para la respuesta
        const solicitudesFormateadas = solicitudes.map(s => ({
            ...s,
            fecha: format(new Date(s.fecha), 'dd/MM/yyyy HH:mm'),
            fotos_book: s.fotos_book ? s.fotos_book.split('|') : []
        }));

        res.json({
            success: true,
            solicitudes: solicitudesFormateadas
        });
    } catch (error) {
        console.error('Error al obtener solicitudes:', error);
        res.status(500).json({
            success: false,
            message: 'Error al obtener las solicitudes',
            error: error.message
        });
    }
};

exports.aceptarSolicitud = async (req, res) => {
    try {
        const { id } = req.params;
        // Primero obtenemos la solicitud para saber el modelo_id
        const solicitud = await SolicitudModel.getById(id);
        if (!solicitud) {
            return res.status(404).json({
                success: false,
                message: 'No se encontró la solicitud'
            });
        }

        // Actualizamos el estado de la solicitud
        const successSolicitud = await SolicitudModel.updateEstado(id, 'aceptado');
        
        // También actualizamos el estado del modelo a Disponible
        const db = require('../config/db');
        await db.execute('UPDATE modelos SET estado = ? WHERE id = ?', ['Disponible', solicitud.modelo_id]);

        // Obtener los datos de contacto del modelo
        const [contactoRows] = await db.execute(`
            SELECT cm.email_contacto, CONCAT(m.nombres, ' ', m.apellido_paterno) as nombre_completo 
            FROM contacto_modelo cm 
            JOIN modelos m ON m.id = cm.modelo_id 
            WHERE m.id = ?`, 
            [solicitud.modelo_id]
        );

        // Enviar correo de aceptación
        if (contactoRows && contactoRows[0]) {
            const { email_contacto, nombre_completo } = contactoRows[0];
            await enviarCorreoAceptacion(email_contacto, nombre_completo);
        }
        
        if (successSolicitud) {
            res.json({
                success: true,
                message: 'Solicitud aceptada exitosamente'
            });
        } else {
            res.status(404).json({
                success: false,
                message: 'No se pudo actualizar la solicitud'
            });
        }
    } catch (error) {
        console.error('Error al aceptar solicitud:', error);
        res.status(500).json({
            success: false,
            message: 'Error al aceptar la solicitud',
            error: error.message
        });
    }
};

exports.rechazarSolicitud = async (req, res) => {
    try {
        const { id } = req.params;
        const success = await SolicitudModel.updateEstado(id, 'rechazado');
        
        if (success) {
            res.json({
                success: true,
                message: 'Solicitud rechazada exitosamente'
            });
        } else {
            res.status(404).json({
                success: false,
                message: 'No se encontró la solicitud'
            });
        }
    } catch (error) {
        console.error('Error al rechazar solicitud:', error);
        res.status(500).json({
            success: false,
            message: 'Error al rechazar la solicitud',
            error: error.message
        });
    }
};

exports.eliminarSolicitud = async (req, res) => {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM solicitudes WHERE id = ?';
        const [result] = await db.execute(query, [id]);
        
        if (result.affectedRows > 0) {
            res.json({
                success: true,
                message: 'Solicitud eliminada exitosamente'
            });
        } else {
            res.status(404).json({
                success: false,
                message: 'No se encontró la solicitud'
            });
        }
    } catch (error) {
        console.error('Error al eliminar solicitud:', error);
        res.status(500).json({
            success: false,
            message: 'Error al eliminar la solicitud',
            error: error.message
        });
    }
};