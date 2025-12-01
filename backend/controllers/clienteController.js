const db = require('../config/db');

const ClienteController = {
    // Obtener todos los clientes con paginación
    getAll: async (req, res) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const offset = (page - 1) * limit;
            
            // Consulta para obtener los clientes con paginación
            const [clientes] = await db.execute(
                'SELECT * FROM clientes ORDER BY id DESC LIMIT ? OFFSET ?',
                [limit, offset]
            );
            
            // Consulta para obtener el total de registros
            const [total] = await db.execute('SELECT COUNT(*) as total FROM clientes');
            
            res.json({
                data: clientes,
                meta: {
                    total: total[0].total,
                    page,
                    limit,
                    totalPages: Math.ceil(total[0].total / limit)
                }
            });
        } catch (error) {
            console.error('Error en getAll:', error);
            res.status(500).json({ message: 'Error al obtener los clientes' });
        }
    },

    // Crear un nuevo cliente
    create: async (req, res) => {
        try {
            const { nombres, apellidos, telefono, correo, direccion, empresa } = req.body;
            
            const [result] = await db.execute(
                'INSERT INTO clientes (nombres, apellidos, telefono, correo, direccion, empresa) VALUES (?, ?, ?, ?, ?, ?)',
                [nombres, apellidos, telefono, correo, direccion, empresa]
            );
            
            res.status(201).json({
                id: result.insertId,
                message: 'Cliente creado exitosamente'
            });
        } catch (error) {
            console.error('Error en create:', error);
            res.status(500).json({ message: 'Error al crear el cliente' });
        }
    },

    // Obtener un cliente por ID
    getById: async (req, res) => {
        try {
            const { id } = req.params;
            const [cliente] = await db.execute(
                'SELECT * FROM clientes WHERE id = ?',
                [id]
            );
            
            if (cliente.length === 0) {
                return res.status(404).json({ message: 'Cliente no encontrado' });
            }
            
            res.json(cliente[0]);
        } catch (error) {
            console.error('Error en getById:', error);
            res.status(500).json({ message: 'Error al obtener el cliente' });
        }
    },

    // Actualizar un cliente
    update: async (req, res) => {
        try {
            const { id } = req.params;
            const { nombres, apellidos, telefono, correo, direccion, empresa } = req.body;
            
            const [result] = await db.execute(
                'UPDATE clientes SET nombres = ?, apellidos = ?, telefono = ?, correo = ?, direccion = ?, empresa = ? WHERE id = ?',
                [nombres, apellidos, telefono, correo, direccion, empresa, id]
            );
            
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Cliente no encontrado' });
            }
            
            res.json({ message: 'Cliente actualizado exitosamente' });
        } catch (error) {
            console.error('Error en update:', error);
            res.status(500).json({ message: 'Error al actualizar el cliente' });
        }
    },

    // Eliminar un cliente
    delete: async (req, res) => {
        try {
            const { id } = req.params;
            const [result] = await db.execute(
                'DELETE FROM clientes WHERE id = ?',
                [id]
            );
            
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Cliente no encontrado' });
            }
            
            res.json({ message: 'Cliente eliminado exitosamente' });
        } catch (error) {
            console.error('Error en delete:', error);
            res.status(500).json({ message: 'Error al eliminar el cliente' });
        }
    }
};

module.exports = ClienteController;