const db = require('../config/db');

class ContratoModel {
    static async crear(contratoData) {
        const conn = await db.getConnection();
        try {
            await conn.beginTransaction();
            
            // Insertar el contrato
            const [result] = await conn.query(
                'INSERT INTO contratos (fecha, fecha_inicio, fecha_fin, cliente_id) VALUES (?, ?, ?, ?)',
                [contratoData.fecha, contratoData.fecha_inicio, contratoData.fecha_fin, contratoData.cliente_id]
            );
            
            const contratoId = result.insertId;
            
            // Vincular modelos y actualizar su estado
            for (const modeloId of contratoData.modelos) {
                await conn.query(
                    'INSERT INTO contrato_modelo (contrato_id, modelo_id, fecha_inicio, fecha_fin, estado) VALUES (?, ?, ?, ?, ?)',
                    [contratoId, modeloId, contratoData.fecha_inicio, contratoData.fecha_fin, 'Activo']
                );
                
                // Actualizar estado de la modelo a 'Ocupado'
                await conn.query(
                    'UPDATE modelos SET estado = "Ocupado" WHERE id = ?',
                    [modeloId]
                );
            }
            
            await conn.commit();
            return contratoId;
        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    }

    static async obtenerPorCliente(clienteId) {
        const conn = await db.getConnection();
        try {
            const [contratos] = await conn.query(
                `SELECT c.*, 
                GROUP_CONCAT(
                    JSON_OBJECT(
                        'id', m.id,
                        'nombres', m.nombres,
                        'apellido_paterno', m.apellido_paterno,
                        'apellido_materno', m.apellido_materno,
                        'contrato_modelo_id', cm.id,
                        'fecha_inicio', cm.fecha_inicio,
                        'fecha_fin', cm.fecha_fin,
                        'estado', cm.estado
                    )
                ) as modelos
                FROM contratos c
                LEFT JOIN contrato_modelo cm ON c.id = cm.contrato_id
                LEFT JOIN modelos m ON cm.modelo_id = m.id
                WHERE c.cliente_id = ?
                GROUP BY c.id`,
                [clienteId]
            );

            return contratos.map(contrato => ({
                ...contrato,
                modelos: contrato.modelos ? JSON.parse(`[${contrato.modelos}]`) : []
            }));
        } finally {
            conn.release();
        }
    }

    static async finalizarModelo(contratoModeloId) {
        const conn = await db.getConnection();
        try {
            await conn.beginTransaction();

            // Actualizar el registro en contrato_modelo
            await conn.query(
                `UPDATE contrato_modelo 
                SET estado = 'Inactivo', 
                    fecha_fin = CURRENT_DATE 
                WHERE id = ?`,
                [contratoModeloId]
            );

            // Obtener el ID de la modelo
            const [modeloResult] = await conn.query(
                'SELECT modelo_id FROM contrato_modelo WHERE id = ?',
                [contratoModeloId]
            );

            if (modeloResult.length > 0) {
                // Actualizar estado de la modelo a 'Disponible'
                await conn.query(
                    'UPDATE modelos SET estado = "Disponible" WHERE id = ?',
                    [modeloResult[0].modelo_id]
                );
            }

            await conn.commit();
            return true;
        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    }

    static async finalizarContrato(contratoId) {
        const conn = await db.getConnection();
        try {
            await conn.beginTransaction();

            // Obtener modelos vinculadas al contrato que están activas
            const [modelos] = await conn.query(
                'SELECT id, modelo_id FROM contrato_modelo WHERE contrato_id = ? AND estado = "Activo"',
                [contratoId]
            );

            // Actualizar estado de las modelos a 'Disponible' y finalizar sus registros
            for (const modelo of modelos) {
                await conn.query(
                    `UPDATE contrato_modelo 
                    SET estado = 'Inactivo', 
                        fecha_fin = CURRENT_DATE 
                    WHERE id = ?`,
                    [modelo.id]
                );

                await conn.query(
                    'UPDATE modelos SET estado = "Disponible" WHERE id = ?',
                    [modelo.modelo_id]
                );
            }

            // Actualizar fecha_fin del contrato
            await conn.query(
                'UPDATE contratos SET fecha_fin = CURRENT_DATE WHERE id = ?',
                [contratoId]
            );

            await conn.commit();
            return true;
        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    }

    static async obtenerModelosDisponibles() {
        const [modelos] = await db.query(
            'SELECT id, nombres, apellido_paterno, apellido_materno FROM modelos WHERE estado = "Disponible"'
        );
        return modelos;
    }
}

module.exports = ContratoModel;