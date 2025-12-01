// backend/controllers/modeloController.js

const ModeloModel = require('../models/ModeloModel');
const DatosAntropometricosModel = require('../models/datosAntropometricosModel');
const ExperienciaModel = require('../models/experienciaModel');
const ContactoModeloModel = require('../models/contactoModeloModel');
const RedesSocialesModeloModel = require('../models/redesSocialesModeloModel');
const FotosModeloModel = require('../models/fotosModeloModel');

// ----------------------------------------------------
// CONTROLADORES PARA MODELOS
// ----------------------------------------------------

// Controlador para crear un nuevo modelo con todos sus datos relacionados
const createModelo = async (req, res) => {
    try {
        console.log('Datos recibidos:', req.body);
        console.log('Archivos recibidos:', req.files);

        // Separar el nombre completo en sus componentes
        const nombreCompleto = (req.body.nombre_completo || '').split(' ');
        
        // Datos básicos del modelo según la estructura de la tabla
        const modeloData = {
            nombres: nombreCompleto[0] || '', // Primer nombre
            apellido_paterno: nombreCompleto[1] || '', // Segundo elemento como apellido paterno
            apellido_materno: nombreCompleto[2] || '', // Tercer elemento como apellido materno
            fecha_nacimiento: req.body.fecha_nacimiento || null,
            sexo: req.body.genero || null
        };

        console.log('Datos del modelo a crear:', modeloData);

        // 1. Crear el modelo primero
        const nuevoModeloId = await ModeloModel.create(modeloData);
        if (!nuevoModeloId) {
            throw new Error('No se pudo obtener el ID del modelo creado');
        }

        // 2. Crear datos antropométricos
        try {
            const datosAntropometricosData = {
                modelo_id: nuevoModeloId,
                altura: req.body.altura ? parseFloat(req.body.altura) : 0,
                peso: req.body.peso ? parseFloat(req.body.peso) : 0,
                busto: req.body.medida_busto ? parseFloat(req.body.medida_busto) : 0,
                cintura: req.body.medida_cintura ? parseFloat(req.body.medida_cintura) : 0,
                cadera: req.body.medida_cadera ? parseFloat(req.body.medida_cadera) : 0,
                talla_zapato: req.body.medida_calzado ? req.body.medida_calzado.toString() : '',
                talla_general: req.body.talla_general || req.body.tipo_cuerpo || '', // Intentar ambos campos
                color_ojos: req.body.color_ojos || '',
                tatuajes_marcas: req.body.tatuajes_marcas || '',
                talla_camisa: req.body.talla_camisa ? req.body.talla_camisa.toString() : ''
            };
            
            console.log('Intentando crear datos antropométricos:', datosAntropometricosData);
            await DatosAntropometricosModel.create(datosAntropometricosData);
            console.log('Datos antropométricos creados exitosamente');
        } catch (error) {
            console.error('Error al crear datos antropométricos:', error);
            throw error;
        }

        // 3. Crear datos de contacto
        try {
            const datosContacto = {
                modelo_id: nuevoModeloId,
                celular: req.body.celular || null,
                email_contacto: req.body.email_contacto || null
            };
            console.log('Datos de contacto a insertar:', datosContacto);
            
            console.log('Intentando crear datos de contacto:', datosContacto);
            await ContactoModeloModel.create(datosContacto);
            console.log('Datos de contacto creados exitosamente');
        } catch (error) {
            console.error('Error al crear datos de contacto:', error);
            throw error;
        }        // 4. Crear datos de redes sociales
        try {
            let redes = [];
            if (req.body.redes_sociales) {
                try {
                    redes = JSON.parse(req.body.redes_sociales);
                } catch (e) {
                    console.error('Error al parsear redes_sociales:', e);
                }
            }

            // Procesar cada red social
            for (const red of redes) {
                const redesSociales = {
                    modelo_id: nuevoModeloId,
                    tipo_red: red.tipo_red || null,
                    url: red.url || null
                };
                
                console.log('Intentando crear datos de red social:', redesSociales);
                await RedesSocialesModeloModel.create(redesSociales);
            }
            console.log('Datos de redes sociales creados exitosamente');
        } catch (error) {
            console.error('Error al crear datos de redes sociales:', error);
            throw error;
        }

        // 5. Crear experiencias si existen
        const experiencias = req.body.experiencias ? JSON.parse(req.body.experiencias) : [];
        if (experiencias.length > 0) {
            for (const exp of experiencias) {
                await ExperienciaModel.create({
                    modelo_id: nuevoModeloId,
                    titulo: exp.titulo,
                    descripcion: exp.descripcion,
                    fecha_evento: exp.fecha_evento
                });
            }
        }

        // 6. Procesar y guardar fotos si existen
        if (req.files && req.files.length > 0) {
            try {
                const fotos = req.files.map(file => ({
                    modelo_id: nuevoModeloId,
                    url_foto: `/uploads/${file.filename}`,
                    descripcion: 'Foto del book'
                }));

                console.log('Intentando guardar fotos:', fotos);
                for (const foto of fotos) {
                    await FotosModeloModel.create(foto);
                }
                console.log('Fotos guardadas exitosamente');
            } catch (error) {
                console.error('Error al guardar fotos:', error);
                throw error;
            }
        }

        // 5. Obtener el modelo creado para la respuesta
        const modeloCreado = await ModeloModel.getById(nuevoModeloId);
        
        res.status(201).json({
            message: 'Modelo creado exitosamente',
            data: modeloCreado
        });
    } catch (error) {
        console.error('Error en createModelo:', error);
        res.status(500).json({ message: 'Error al crear el modelo y sus datos relacionados', error: error.message });
    }
};

// Controlador para obtener todos los modelos
const getAllModelos = async (req, res) => {
    try {
        const modelos = await ModeloModel.getAll();
        res.status(200).json(modelos);
    } catch (error) {
        console.error('Error en getAllModelos:', error);
        res.status(500).json({ message: 'Error al obtener los modelos', error: error.message });
    }
};

// Controlador para obtener un modelo por ID
const getModeloById = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Obtener información básica del modelo
        const modelo = await ModeloModel.getById(id);
        if (!modelo) {
            return res.status(404).json({ message: 'Modelo no encontrado' });
        }
        
        // Incluir el estado en la respuesta
        modelo.estado = modelo.estado || 'Disponible';

        // Obtener datos antropométricos
        const datosAntropometricos = await DatosAntropometricosModel.getByModeloId(id);
        
        // Obtener datos de contacto
        const contacto = await ContactoModeloModel.getByModeloId(id);
        
        // Obtener datos de redes sociales
        const redesSociales = await RedesSocialesModeloModel.getByModeloId(id);
        
        // Obtener experiencias
        const experiencias = await ExperienciaModel.getByModeloId(id);
        
        // Obtener fotos
        const fotos = await FotosModeloModel.getByModeloId(id);

        // Construir respuesta completa
        const modeloCompleto = {
            ...modelo,
            datos_antropometricos: datosAntropometricos || null,
            contacto: contacto || null,
            redes_sociales: redesSociales || null,
            experiencias: experiencias || [],
            fotos: fotos || []
        };

        res.status(200).json(modeloCompleto);
    } catch (error) {
        console.error('Error en getModeloById:', error);
        res.status(500).json({ message: 'Error al obtener el modelo', error: error.message });
    }
};

// Controlador para actualizar un modelo
const updateModelo = async (req, res) => {
    try {
        const { id } = req.params;
        
        // 1. Actualizar datos básicos del modelo
        const nombreCompleto = (req.body.nombre_completo || '').split(' ');
        const modeloData = {
            nombres: nombreCompleto[0] || '',
            apellido_paterno: nombreCompleto[1] || '',
            apellido_materno: nombreCompleto[2] || '',
            fecha_nacimiento: req.body.fecha_nacimiento || null,
            sexo: req.body.genero || null
        };

        const modeloUpdated = await ModeloModel.update(id, modeloData);
        if (!modeloUpdated) {
            return res.status(404).json({ message: 'Modelo no encontrado' });
        }

        // 2. Actualizar datos antropométricos
        const datosAntropometricosData = {
            altura: parseFloat(req.body.altura),
            peso: parseFloat(req.body.peso),
            medida_busto: parseFloat(req.body.medida_busto),
            medida_cintura: parseFloat(req.body.medida_cintura),
            medida_cadera: parseFloat(req.body.medida_cadera),
            medida_calzado: req.body.medida_calzado,
            color_ojos: req.body.color_ojos,
            color_cabello: req.body.color_cabello || '',
            tipo_cuerpo: req.body.tipo_cuerpo,
            tatuajes_marcas: req.body.tatuajes_marcas || ''
        };
        await DatosAntropometricosModel.update(id, datosAntropometricosData);

        // 3. Actualizar datos de contacto
        const datosContacto = {
            celular: req.body.celular || '',
            email: req.body.email || ''
        };
        await ContactoModeloModel.update(id, datosContacto);

        // 4. Actualizar redes sociales
        const redesSociales = {
            facebook: req.body.facebook || '',
            instagram: req.body.instagram || '',
            tiktok: req.body.tiktok || '',
            youtube: req.body.youtube || ''
        };
        await RedesSocialesModeloModel.update(id, redesSociales);

        // 5. Actualizar experiencias si se proporcionan
        if (req.body.experiencias) {
            const experiencias = JSON.parse(req.body.experiencias);
            // Primero eliminar experiencias existentes
            await ExperienciaModel.deleteAllByModeloId(id);
            // Luego crear las nuevas
            for (const exp of experiencias) {
                await ExperienciaModel.create({
                    modelo_id: id,
                    titulo: exp.titulo,
                    descripcion: exp.descripcion,
                    fecha_evento: exp.fecha_evento
                });
            }
        }

        // 6. Procesar nuevas fotos si se proporcionan
        if (req.files && req.files.length > 0) {
            const fotos = req.files.map(file => ({
                modelo_id: id,
                url: `/uploads/${file.filename}`,
                tipo: 'perfil',
                fecha_subida: new Date()
            }));

            for (const foto of fotos) {
                await FotosModeloModel.create(foto);
            }
        }

        res.status(200).json({ message: 'Modelo y datos relacionados actualizados con éxito' });
    } catch (error) {
        console.error('Error en updateModelo:', error);
        res.status(500).json({ message: 'Error al actualizar el modelo', error: error.message });
    }
};

// Controlador para eliminar un modelo
const deleteModelo = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Debido a las llaves foráneas y la configuración CASCADE, 
        // no necesitamos eliminar manualmente los registros relacionados
        const deleted = await ModeloModel.delete(id);
        
        if (deleted) {
            res.status(200).json({ 
                success: true,
                message: 'Modelo y todos sus datos relacionados eliminados con éxito'
            });
        } else {
            res.status(404).json({ 
                success: false,
                message: 'Modelo no encontrado'
            });
        }
    } catch (error) {
        console.error('Error en deleteModelo:', error);
        res.status(500).json({ 
            success: false,
            message: 'Error al eliminar el modelo',
            error: error.message 
        });
    }
};

// <--- NUEVA FUNCIÓN: Controlador para la subida de MÚLTIPLES imágenes
// NOTA: Esta función DEBERÍA usarse con Multer en la ruta.
// Se asume que Multer ya guardó los archivos y 'req.files' está poblado.
const uploadModelProfileImages = async (req, res) => {
    if (!req.files || req.files.length === 0) {
        return res.status(400).json({ message: 'No se han seleccionado archivos de imagen.' });
    }

    // Ajusta la URL base según cómo Multer guarde las imágenes
    // Si Multer guarda en 'backend/public/uploads/nombre.jpg' y lo sirves en '/uploads'
    const imageUrls = req.files.map(file => `/uploads/${file.filename}`);

    console.log(`Imágenes de perfil subidas exitosamente: ${imageUrls}`);

    res.status(200).json({
        message: 'Imágenes subidas con éxito',
        imageUrls: imageUrls
    });
};

// --- NUEVO CONTROLADOR: Establecer la Imagen de Perfil ---
const setProfileImage = async (req, res) => {
    const { id } = req.params; // ID del modelo
    const { newImageUrl } = req.body; // La URL de la imagen que el frontend quiere establecer como perfil

    if (!newImageUrl) {
        return res.status(400).json({ message: 'URL de imagen de perfil es requerida.' });
    }

    try {
        const success = await ModeloModel.updateProfileImage(id, newImageUrl);
        if (success) {
            res.status(200).json({ message: 'Imagen de perfil actualizada correctamente.' });
        } else {
            res.status(404).json({ message: 'Modelo no encontrado o no se pudo actualizar la imagen de perfil.' });
        }
    } catch (error) {
        console.error("Error en setProfileImage:", error);
        res.status(500).json({ message: 'Error interno del servidor al establecer la imagen de perfil.', error: error.message });
    }
};


// ----------------------------------------------------
// CONTROLADORES PARA DATOS ANTROPOMÉTRICOS (en el mismo archivo)
// ----------------------------------------------------

const createDatosAntropometricos = async (req, res) => {
    try {
        const { modeloId } = req.params;
        const data = req.body;
        const antropometricoId = await DatosAntropometricosModel.create({ modelo_id: modeloId, ...data });
        res.status(201).json({ id: antropometricoId, modelo_id: modeloId, ...data });
    } catch (error) {
        console.error('Error en createDatosAntropometricos:', error);
        res.status(500).json({ message: 'Error al guardar datos antropométricos', error: error.message });
    }
};

const updateDatosAntropometricos = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const updated = await DatosAntropometricosModel.update(id, data);
        if (updated) {
            res.status(200).json({ message: 'Datos antropométricos actualizados con éxito' });
        } else {
            res.status(404).json({ message: 'Datos antropométricos no encontrados' });
        }
    } catch (error) {
        console.error('Error en updateDatosAntropometricos:', error);
        res.status(500).json({ message: 'Error al actualizar datos antropométricos', error: error.message });
    }
};

const deleteDatosAntropometricos = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await DatosAntropometricosModel.delete(id);
        if (deleted) {
            res.status(200).json({ message: 'Datos antropométricos eliminados con éxito' });
        } else {
            res.status(404).json({ message: 'Datos antropométricos no encontrados' });
        }
    } catch (error) {
        console.error('Error en deleteDatosAntropometricos:', error);
        res.status(500).json({ message: 'Error al eliminar datos antropométricos', error: error.message });
    }
};

// ----------------------------------------------------
// CONTROLADORES PARA EXPERIENCIAS (en el mismo archivo)
// ----------------------------------------------------

const createExperiencia = async (req, res) => {
    try {
        const { modeloId } = req.params;
        const data = req.body;
        const experienciaId = await ExperienciaModel.create({ modelo_id: modeloId, ...data });
        res.status(201).json({ id: experienciaId, modelo_id: modeloId, ...data });
    } catch (error) {
        console.error('Error en createExperiencia:', error);
        res.status(500).json({ message: 'Error al guardar experiencia', error: error.message });
    }
};

const updateExperiencia = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const updated = await ExperienciaModel.update(id, data);
        if (updated) {
            res.status(200).json({ message: 'Experiencia actualizada con éxito' });
        } else {
            res.status(404).json({ message: 'Experiencia no encontrada' });
        }
    } catch (error) {
        console.error('Error en updateExperiencia:', error);
        res.status(500).json({ message: 'Error al actualizar experiencia', error: error.message });
    }
};

const deleteExperiencia = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await ExperienciaModel.delete(id);
        if (deleted) {
            res.status(200).json({ message: 'Experiencia eliminada con éxito' });
        } else {
            res.status(404).json({ message: 'Experiencia no encontrada' });
        }
    } catch (error) {
        console.error('Error en deleteExperiencia:', error);
        res.status(500).json({ message: 'Error al eliminar experiencia', error: error.message });
    }
};

// ¡MUY IMPORTANTE! Exporta todas las funciones que usas en tus rutas.
module.exports = {
    createModelo,
    getAllModelos,
    getModeloById,
    updateModelo,
    deleteModelo,
    uploadModelProfileImages,
    setProfileImage, // <--- EXPORTA EL NUEVO CONTROLADOR
    createDatosAntropometricos,
    updateDatosAntropometricos,
    deleteDatosAntropometricos,
    createExperiencia,
    updateExperiencia,
    deleteExperiencia
};