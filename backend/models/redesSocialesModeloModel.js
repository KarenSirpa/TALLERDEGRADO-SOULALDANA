// backend/models/redesSocialesModeloModel.js
const db = require('../config/db');

const RedesSocialesModeloModel = {
    create: async (data) => {
        const { modelo_id, tipo_red, url } = data;
        const query = 'INSERT INTO redes_sociales_modelo (modelo_id, tipo_red, url) VALUES (?, ?, ?)';
        const [result] = await db.execute(query, [modelo_id, tipo_red, url]);
        return result.insertId;
    },

    createMany: async (modeloId, redes) => {
        for (const red of redes) {
            await RedesSocialesModeloModel.create({
                modelo_id: modeloId,
                tipo_red: red.tipo_red,
                url: red.url
            });
        }
    },

    getByModeloId: async (modeloId) => {
        const query = 'SELECT * FROM redes_sociales_modelo WHERE modelo_id = ?';
        const [rows] = await db.execute(query, [modeloId]);
        return rows;
    }
};

module.exports = RedesSocialesModeloModel;