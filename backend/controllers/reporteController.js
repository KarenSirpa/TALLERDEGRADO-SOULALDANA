const db = require('../config/db');

class ReporteController {
    static async getEstadisticasGenerales(req, res) {
        const conn = await db.getConnection();
        try {
            // Total de modelos y conteo por estado
            const [estadisticasModelos] = await conn.query(`
                SELECT 
                    COUNT(*) as total_modelos,
                    SUM(CASE WHEN estado = 'Disponible' THEN 1 ELSE 0 END) as modelos_disponibles,
                    SUM(CASE WHEN estado = 'Ocupado' THEN 1 ELSE 0 END) as modelos_ocupados,
                    SUM(CASE WHEN estado = 'Pendiente' THEN 1 ELSE 0 END) as modelos_pendientes
                FROM modelos
            `);

            // Modelos más contratados (top 5)
            const [modelosPopulares] = await conn.query(`
                SELECT 
                    m.id,
                    m.nombres,
                    m.apellido_paterno,
                    COUNT(cm.id) as total_contratos
                FROM modelos m
                LEFT JOIN contrato_modelo cm ON m.id = cm.modelo_id
                GROUP BY m.id, m.nombres, m.apellido_paterno
                ORDER BY total_contratos DESC
                LIMIT 5
            `);

            // Estadísticas de contratos
            const [estadisticasContratos] = await conn.query(`
                SELECT 
                    COUNT(DISTINCT c.id) as total_contratos,
                    COUNT(DISTINCT c.cliente_id) as total_clientes_activos,
                    COUNT(DISTINCT CASE WHEN c.fecha_fin IS NULL THEN c.id END) as contratos_activos
                FROM contratos c
            `);

            // Contratos por mes (últimos 6 meses)
            const [contratosPorMes] = await conn.query(`
                SELECT 
                    DATE_FORMAT(fecha_inicio, '%Y-%m') as mes,
                    COUNT(*) as total
                FROM contratos
                WHERE fecha_inicio >= DATE_SUB(CURRENT_DATE, INTERVAL 6 MONTH)
                GROUP BY DATE_FORMAT(fecha_inicio, '%Y-%m')
                ORDER BY mes ASC
            `);

            // Distribución por sexo
            const [distribucionSexo] = await conn.query(`
                SELECT 
                    sexo,
                    COUNT(*) as total
                FROM modelos
                GROUP BY sexo
            `);

            res.json({
                success: true,
                data: {
                    estadisticas_generales: estadisticasModelos[0],
                    modelos_populares: modelosPopulares,
                    estadisticas_contratos: estadisticasContratos[0],
                    contratos_por_mes: contratosPorMes,
                    distribucion_sexo: distribucionSexo
                }
            });

        } catch (error) {
            console.error('Error al obtener estadísticas:', error);
            res.status(500).json({
                success: false,
                message: 'Error al obtener las estadísticas'
            });
        } finally {
            conn.release();
        }
    }
}

module.exports = ReporteController;