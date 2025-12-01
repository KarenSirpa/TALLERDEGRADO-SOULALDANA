// backend/models/fotosModeloModel.js
const db = require('../config/db');

const FotosModeloModel = {
    create: async (data) => {
        const { modelo_id, url_foto, descripcion } = data;
        const query = 'INSERT INTO fotos_modelo (modelo_id, url_foto, descripcion) VALUES (?, ?, ?)';
        const [result] = await db.execute(query, [modelo_id, url_foto, descripcion]);
        return result.insertId;
    },

    createMany: async (modeloId, fotos) => {
        for (const foto of fotos) {
            await FotosModeloModel.create({
                modelo_id: modeloId,
                url_foto: foto.url_foto || foto,
                descripcion: foto.descripcion || 'Foto del book'
            });
        }
    },

    getByModeloId: async (modeloId) => {
        const query = 'SELECT * FROM fotos_modelo WHERE modelo_id = ?';
        const [rows] = await db.execute(query, [modeloId]);
        return rows;
    }
};

module.exports = FotosModeloModel;