const ModeloModel = require('../models/ModeloModel');
const DatosAntropometricosModel = require('../models/datosAntropometricosModel');
const ExperienciaModel = require('../models/experienciaModel');
const ContactoModeloModel = require('../models/contactoModeloModel');
const { enviarCorreoPostulacion } = require('../utils/emailService');
const RedesSocialesModeloModel = require('../models/redesSocialesModeloModel');
const FotosModeloModel = require('../models/fotosModeloModel');
const SolicitudModel = require('../models/SolicitudModel');

exports.crearPostulacion = async (req, res) => {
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
            sexo: req.body.genero || null,
            estado: 'Pendiente' // Estado inicial para postulaciones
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
                altura: req.body.altura ? parseFloat(req.body.altura) : null,
                peso: req.body.peso ? parseFloat(req.body.peso) : null,
                busto: req.body.busto ? parseFloat(req.body.busto) : null,
                cintura: req.body.cintura ? parseFloat(req.body.cintura) : null,
                cadera: req.body.cadera ? parseFloat(req.body.cadera) : null,
                talla_zapato: req.body.talla_zapato || null,
                talla_general: req.body.talla_general || '',
                color_ojos: req.body.color_ojos || '',
                tatuajes_marcas: req.body.tatuajes_marcas || '',
                talla_camisa: req.body.talla_camisa || ''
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
        }

        // 4. Crear datos de redes sociales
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
        try {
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
            console.log('Experiencias creadas exitosamente');
        } catch (error) {
            console.error('Error al crear experiencias:', error);
            throw error;
        }

        // 6. Procesar y guardar fotos si existen
        try {
            if (req.files && Array.isArray(req.files) && req.files.length > 0) {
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
            } else {
                console.log('No se recibieron fotos');
            }
        } catch (error) {
            console.error('Error al guardar fotos:', error);
            throw error;
        }

        // Crear la solicitud
        try {
            await SolicitudModel.create({
                modelo_id: nuevoModeloId
            });
            console.log('Solicitud creada exitosamente');

            // Enviar correo de confirmación de postulación
            if (req.body.email_contacto) {
                await enviarCorreoPostulacion(
                    req.body.email_contacto,
                    req.body.nombre_completo.split(' ')[0] // Usar el primer nombre
                );
            }
        } catch (error) {
            console.error('Error al crear la solicitud:', error);
            throw error;
        }

        // Obtener el modelo creado para la respuesta
        const modeloCreado = await ModeloModel.getById(nuevoModeloId);
        
        res.status(201).json({
            message: 'Tu postulación ha sido enviada exitosamente. Nos pondremos en contacto contigo pronto.',
            data: modeloCreado
        });
    } catch (error) {
        console.error('Error en crearPostulacion:', error);
        res.status(500).json({ 
            message: 'Error al crear la postulación y sus datos relacionados', 
            error: error.message 
        });
    }
};