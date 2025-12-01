// backend/models/ModeloModel.js (Actualizado)

const db = require('../config/db');
const { encrypt, decrypt } = require('../utils/encryption');

const ModeloModel = {
    create: async (modeloData) => {
        const { apellido_paterno, apellido_materno, nombres, fecha_nacimiento, sexo, estado } = modeloData;

        const query = 'INSERT INTO modelos (apellido_paterno, apellido_materno, nombres, fecha_nacimiento, sexo, estado) VALUES (?, ?, ?, ?, ?, ?)';
        const [result] = await db.execute(query, [apellido_paterno, apellido_materno, nombres, fecha_nacimiento, sexo, estado || 'Disponible']);
        return result.insertId;
    },
    
    getAll: async () => {
        const query = `
            SELECT
                m.*,
                da.id AS da_id, da.cintura, da.cadera, da.busto, da.talla_camisa, da.talla_general, da.talla_zapato, da.color_ojos, da.altura, da.peso, da.tatuajes_marcas,
                c.celular, c.email_contacto,
                e.id AS exp_id, e.titulo, e.descripcion, e.fecha_evento,
                GROUP_CONCAT(DISTINCT rs.tipo_red, ':', rs.url) as redes_sociales_lista,
                GROUP_CONCAT(DISTINCT f.url_foto) as fotos_lista
            FROM modelos m
            LEFT JOIN datos_antropometricos da ON m.id = da.modelo_id
            LEFT JOIN contacto_modelo c ON m.id = c.modelo_id
            LEFT JOIN redes_sociales_modelo rs ON m.id = rs.modelo_id
            LEFT JOIN fotos_modelo f ON m.id = f.modelo_id
            LEFT JOIN experiencias e ON m.id = e.modelo_id
            WHERE m.estado != 'Pendiente'
            GROUP BY m.id, da.id, c.id, e.id
            ORDER BY m.id, e.fecha_evento DESC, e.id DESC
        `;
        const [rows] = await db.execute(query);

        const modelosMap = new Map();

        rows.forEach(row => {
            if (!modelosMap.has(row.id)) {
                // Procesar redes sociales
                const redesSociales = {};
                if (row.redes_sociales_lista) {
                    row.redes_sociales_lista.split(',').forEach(red => {
                        const [tipo, url] = red.split(':');
                        redesSociales[tipo] = url;
                    });
                }

                // Procesar fotos
                const fotos = row.fotos_lista ? row.fotos_lista.split(',') : [];

                // Calcular edad
                const edad = row.fecha_nacimiento ? Math.floor((new Date() - new Date(row.fecha_nacimiento)) / 31557600000) : null;
                
                // Procesar datos antropométricos y desencriptarlos
                const datos_antropometricos = row.da_id ? {
                    id: row.da_id,
                    cintura: row.cintura ? decrypt(row.cintura) : null,
                    cadera: row.cadera ? decrypt(row.cadera) : null,
                    busto: row.busto ? decrypt(row.busto) : null,
                    talla_camisa: row.talla_camisa ? decrypt(row.talla_camisa) : null,
                    talla_general: row.talla_general ? decrypt(row.talla_general) : null,
                    talla_zapato: row.talla_zapato ? decrypt(row.talla_zapato) : null,
                    color_ojos: row.color_ojos ? decrypt(row.color_ojos) : null,
                    altura: row.altura ? parseFloat(decrypt(row.altura)) : null,
                    peso: row.peso ? parseFloat(decrypt(row.peso)) : null,
                    tatuajes_marcas: row.tatuajes_marcas ? decrypt(row.tatuajes_marcas) : null
                } : null;

                modelosMap.set(row.id, {
                    id: row.id,
                    nombres: row.nombres,
                    apellido_paterno: row.apellido_paterno,
                    apellido_materno: row.apellido_materno,
                    fecha_nacimiento: row.fecha_nacimiento,
                    edad: edad,
                    sexo: row.sexo,
                    estado: row.estado || 'Disponible',
                    celular: row.celular,
                    email_contacto: row.email_contacto,
                    redes_sociales: redesSociales,
                    fotos_book: fotos,
                    datos_antropometricos: datos_antropometricos,
                    experiencias: []
                });
            }
            const model = modelosMap.get(row.id);

            if (row.da_id && !model.datos_antropometricos) {
                model.datos_antropometricos = {
                    id: row.da_id,
                    cintura: row.cintura ? decrypt(row.cintura) : null,
                    cadera: row.cadera ? decrypt(row.cadera) : null,
                    busto: row.busto ? decrypt(row.busto) : null,
                    talla_camisa: row.talla_camisa ? decrypt(row.talla_camisa) : null,
                    talla_general: row.talla_general ? decrypt(row.talla_general) : null,
                    talla_zapato: row.talla_zapato ? decrypt(row.talla_zapato) : null,
                    color_ojos: row.color_ojos ? decrypt(row.color_ojos) : null,
                    altura: row.altura ? parseFloat(decrypt(row.altura)) : null,
                    peso: row.peso ? parseFloat(decrypt(row.peso)) : null,
                    tatuajes_marcas: row.tatuajes_marcas ? decrypt(row.tatuajes_marcas) : null,
                };
            }

            if (row.exp_id) {
                const experienceExists = model.experiencias.some(exp => exp.id === row.exp_id);
                if (!experienceExists) {
                    model.experiencias.push({
                        id: row.exp_id,
                        titulo: row.titulo,
                        descripcion: row.descripcion,
                        fecha_evento: row.fecha_evento,
                    });
                }
            }
        });
        return Array.from(modelosMap.values());
    },

    getById: async (id) => {
        const query = `
            SELECT
                m.*,
                da.id AS da_id, 
                da.cintura,
                da.cadera, 
                da.busto, 
                da.talla_camisa, 
                da.talla_general, 
                da.talla_zapato, 
                da.color_ojos, 
                da.altura, 
                da.peso, 
                da.tatuajes_marcas,
                e.id AS exp_id, 
                e.titulo, 
                e.descripcion, 
                e.fecha_evento,
                GROUP_CONCAT(DISTINCT rs.tipo_red, ':', rs.url) as redes_sociales_lista,
                GROUP_CONCAT(DISTINCT f.url_foto) as fotos_lista
            FROM modelos m
            LEFT JOIN datos_antropometricos da ON m.id = da.modelo_id
            LEFT JOIN experiencias e ON m.id = e.modelo_id
            LEFT JOIN redes_sociales_modelo rs ON m.id = rs.modelo_id
            LEFT JOIN fotos_modelo f ON m.id = f.modelo_id
            WHERE m.id = ?
            GROUP BY m.id, da.id, e.id
            ORDER BY e.fecha_evento DESC, e.id DESC
        `;
        const [rows] = await db.execute(query, [id]);

        if (rows.length === 0) return null;

        // Procesar redes sociales
        const redesSociales = {};
        if (rows[0].redes_sociales_lista) {
            rows[0].redes_sociales_lista.split(',').forEach(red => {
                const [tipo, url] = red.split(':');
                redesSociales[tipo] = url;
            });
        }

        // Procesar fotos
        const fotos = rows[0].fotos_lista ? rows[0].fotos_lista.split(',') : [];

        // Calcular edad
        const edad = rows[0].fecha_nacimiento ? Math.floor((new Date() - new Date(rows[0].fecha_nacimiento)) / 31557600000) : null;

        const model = {
            id: rows[0].id,
            nombres: rows[0].nombres,
            apellido_paterno: rows[0].apellido_paterno,
            apellido_materno: rows[0].apellido_materno,
            fecha_nacimiento: rows[0].fecha_nacimiento,
            edad: edad,
            sexo: rows[0].sexo,
            estado: rows[0].estado || 'Disponible',
            redes_sociales: redesSociales,
            fotos_book: fotos,
            datos_antropometricos: null,
            experiencias: []
        };

        if (rows[0].da_id) {
            model.datos_antropometricos = {
                id: rows[0].da_id,
                cintura: rows[0].cintura ? decrypt(rows[0].cintura) : null,
                cadera: rows[0].cadera ? decrypt(rows[0].cadera) : null,
                busto: rows[0].busto ? decrypt(rows[0].busto) : null,
                talla_camisa: rows[0].talla_camisa ? decrypt(rows[0].talla_camisa) : null,
                talla_general: rows[0].talla_general ? decrypt(rows[0].talla_general) : null,
                talla_zapato: rows[0].talla_zapato ? decrypt(rows[0].talla_zapato) : null,
                color_ojos: rows[0].color_ojos ? decrypt(rows[0].color_ojos) : null,
                altura: rows[0].altura ? parseFloat(decrypt(rows[0].altura)) : null,
                peso: rows[0].peso ? parseFloat(decrypt(rows[0].peso)) : null,
                tatuajes_marcas: rows[0].tatuajes_marcas ? decrypt(rows[0].tatuajes_marcas) : null,
            };
        }

        rows.forEach(row => {
            if (row.exp_id) {
                const experienceExists = model.experiencias.some(exp => exp.id === row.exp_id);
                if (!experienceExists) {
                    model.experiencias.push({
                        id: row.exp_id,
                        titulo: row.titulo,
                        descripcion: row.descripcion,
                        fecha_evento: row.fecha_evento,
                    });
                }
            }
        });

        return model;
    },

    update: async (id, modeloData) => {
        const { nombre_completo, fecha_nacimiento, edad, celular, genero, email_contacto, redes_sociales, fotos_book } = modeloData;

        const rs = redes_sociales ? JSON.stringify(redes_sociales) : null;
        const fb = fotos_book && fotos_book.length > 0 ? JSON.stringify(fotos_book) : null;

        const query = 'UPDATE modelos SET nombre_completo=?, fecha_nacimiento=?, edad=?, celular=?, genero=?, email_contacto=?, redes_sociales=?, fotos_book=? WHERE id=?';
        const [result] = await db.execute(query, [nombre_completo, fecha_nacimiento, edad, celular, genero, email_contacto, rs, fb, id]);
        return result.affectedRows > 0;
    },

    delete: async (id) => {
        const query = 'DELETE FROM modelos WHERE id = ?';
        const [result] = await db.execute(query, [id]);
        return result.affectedRows > 0;
    },

    // --- NUEVO MÉTODO: updateProfileImage ---
    updateProfileImage: async (modelId, newImageUrl) => {
        // Primero, obtenemos el modelo para manipular su fotos_book actual
        const getQuery = 'SELECT fotos_book FROM modelos WHERE id = ?';
        const [rows] = await db.execute(getQuery, [modelId]);

        if (rows.length === 0) {
            return false; // Modelo no encontrado
        }

        let currentFotosBook = rows[0].fotos_book ? JSON.parse(rows[0].fotos_book) : [];

        // Lógica para mover newImageUrl al principio del array
        let updatedFotosBook = [];
        const filteredPhotos = currentFotosBook.filter(url => url !== newImageUrl); // Elimina la imagen de su posición actual

        updatedFotosBook.push(newImageUrl); // Añade la nueva imagen como la primera
        updatedFotosBook = updatedFotosBook.concat(filteredPhotos); // Concatena el resto de las imágenes

        const updatedFotosBookJson = JSON.stringify(updatedFotosBook);

        // Actualiza solo el campo fotos_book
        const updateQuery = 'UPDATE modelos SET fotos_book = ? WHERE id = ?';
        const [result] = await db.execute(updateQuery, [updatedFotosBookJson, modelId]);

        return result.affectedRows > 0;
    }
};

module.exports = ModeloModel;