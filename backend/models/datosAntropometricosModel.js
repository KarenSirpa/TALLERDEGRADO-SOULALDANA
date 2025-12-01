// backend/models/datosAntropometricosModel.js
const db = require('../config/db');
const { encrypt, decrypt } = require('../utils/encryption');

const DatosAntropometricosModel = {
    create: async (data) => {
        const { 
            modelo_id, 
            cintura, 
            cadera, 
            busto, 
            talla_camisa, 
            talla_general, 
            talla_zapato, 
            color_ojos, 
            tatuajes_marcas, 
            altura, 
            peso 
        } = data;

        // No necesitamos encriptar estos campos
        const [result] = await db.execute(
            'INSERT INTO datos_antropometricos (modelo_id, cintura, cadera, busto, talla_camisa, talla_general, talla_zapato, color_ojos, tatuajes_marcas, altura, peso) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [
                modelo_id,
                encrypt(cintura ? cintura.toString() : '0'),
                encrypt(cadera ? cadera.toString() : '0'),
                encrypt(busto ? busto.toString() : '0'),
                encrypt(talla_camisa || ''),
                encrypt(talla_general || ''),
                encrypt(talla_zapato || ''),
                encrypt(color_ojos || ''),
                encrypt(tatuajes_marcas || ''),
                encrypt(altura ? altura.toString() : '0'),
                encrypt(peso ? peso.toString() : '0')
            ]
        );
        return result.insertId;
    },

    update: async (id, data) => {
        const { cintura, cadera, busto, talla_camisa, talla_general, talla_zapato, color_ojos, tatuajes_marcas, altura, peso } = data;

        const [result] = await db.execute(
            'UPDATE datos_antropometricos SET cintura=?, cadera=?, busto=?, talla_camisa=?, talla_general=?, talla_zapato=?, color_ojos=?, tatuajes_marcas=?, altura=?, peso=? WHERE id=?',
            [
                encrypt(cintura ? cintura.toString() : '0'),
                encrypt(cadera ? cadera.toString() : '0'),
                encrypt(busto ? busto.toString() : '0'),
                encrypt(talla_camisa || ''),
                encrypt(talla_general || ''),
                encrypt(talla_zapato || ''),
                encrypt(color_ojos || ''),
                encrypt(tatuajes_marcas || ''),
                encrypt(altura ? altura.toString() : '0'),
                encrypt(peso ? peso.toString() : '0'),
                id
            ]
        );
        return result.affectedRows > 0;
    },

    // AÑADE O COMPLETA ESTAS FUNCIONES:
    getById: async (id) => {
        const [rows] = await db.execute('SELECT * FROM datos_antropometricos WHERE id = ?', [id]);
        if (rows.length > 0) {
            const data = rows[0];
            return {
                ...data,
                cintura: decrypt(data.cintura),
                cadera: decrypt(data.cadera),
                busto: decrypt(data.busto),
                talla_camisa: decrypt(data.talla_camisa),
                talla_general: decrypt(data.talla_general),
                talla_zapato: decrypt(data.talla_zapato),
                color_ojos: decrypt(data.color_ojos),
                tatuajes_marcas: decrypt(data.tatuajes_marcas),
                altura: decrypt(data.altura),
                peso: decrypt(data.peso)
            };
        }
        return null;
    },

    getByModeloId: async (modeloId) => {
        const [rows] = await db.execute('SELECT * FROM datos_antropometricos WHERE modelo_id = ?', [modeloId]);
        if (rows.length > 0) {
            const data = rows[0];
            return {
                ...data,
                cintura: decrypt(data.cintura),
                cadera: decrypt(data.cadera),
                busto: decrypt(data.busto),
                talla_camisa: decrypt(data.talla_camisa),
                talla_general: decrypt(data.talla_general),
                talla_zapato: decrypt(data.talla_zapato),
                color_ojos: decrypt(data.color_ojos),
                tatuajes_marcas: decrypt(data.tatuajes_marcas),
                altura: decrypt(data.altura),
                peso: decrypt(data.peso)
            };
        }
        return null;
    },

    delete: async (id) => { // <-- Esta es la función para eliminar un dato antropométrico por su propio ID
        const [result] = await db.execute('DELETE FROM datos_antropometricos WHERE id = ?', [id]);
        return result.affectedRows > 0;
    },
};

module.exports = DatosAntropometricosModel;