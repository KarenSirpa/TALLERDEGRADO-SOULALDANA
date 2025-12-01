// backend/models/contactoModeloModel.js
const db = require('../config/db');

const ContactoModeloModel = {
    create: async (data) => {
        const { modelo_id, celular, email_contacto } = data;
        const query = 'INSERT INTO contacto_modelo (modelo_id, celular, email_contacto) VALUES (?, ?, ?)';
        const [result] = await db.execute(query, [modelo_id, celular, email_contacto]);
        return result.insertId;
    },

    getByModeloId: async (modeloId) => {
        const query = 'SELECT * FROM contacto_modelo WHERE modelo_id = ?';
        const [rows] = await db.execute(query, [modeloId]);
        return rows[0] || null;
    },

    update: async (modeloId, data) => {
        const { celular, email_contacto } = data;
        const query = 'UPDATE contacto_modelo SET celular = ?, email_contacto = ? WHERE modelo_id = ?';
        const [result] = await db.execute(query, [celular, email_contacto, modeloId]);
        return result.affectedRows > 0;
    }
};

module.exports = ContactoModeloModel;