const db = require('../config/db');

class SolicitudModel {
    static async create(solicitudData) {
        try {
            const query = `
                INSERT INTO solicitudes (fecha, estado, modelo_id)
                VALUES (NOW(), 'pendiente', ?)
            `;
            const [result] = await db.execute(query, [solicitudData.modelo_id]);
            return result.insertId;
        } catch (error) {
            console.error('Error en SolicitudModel.create:', error);
            throw error;
        }
    }

    static async getById(id) {
        try {
            const [rows] = await db.execute('SELECT * FROM solicitudes WHERE id = ?', [id]);
            return rows[0];
        } catch (error) {
            console.error('Error en SolicitudModel.getById:', error);
            throw error;
        }
    }

    static async updateEstado(id, estado) {
        try {
            const query = 'UPDATE solicitudes SET estado = ? WHERE id = ?';
            const [result] = await db.execute(query, [estado, id]);
            return result.affectedRows > 0;
        } catch (error) {
            console.error('Error en SolicitudModel.updateEstado:', error);
            throw error;
        }
    }

    static async getById(id) {
        try {
            const [rows] = await db.execute('SELECT * FROM solicitudes WHERE id = ?', [id]);
            return rows[0];
        } catch (error) {
            console.error('Error en SolicitudModel.getById:', error);
            throw error;
        }
    }

    static async getByModeloId(modeloId) {
        try {
            const [rows] = await db.execute('SELECT * FROM solicitudes WHERE modelo_id = ?', [modeloId]);
            return rows[0];
        } catch (error) {
            console.error('Error en SolicitudModel.getByModeloId:', error);
            throw error;
        }
    }
}

module.exports = SolicitudModel;