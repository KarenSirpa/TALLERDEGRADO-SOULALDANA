const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const db = require('../config/db');
const { encrypt } = require('../utils/encryption');

// Verificar que las claves estén cargadas correctamente
console.log('ENCRYPTION_KEY length:', process.env.ENCRYPTION_KEY ? process.env.ENCRYPTION_KEY.length : 0);
console.log('IV_KEY length:', process.env.IV_KEY ? process.env.IV_KEY.length : 0);

async function encriptarDatosAntropometricos() {
    try {
        // 1. Obtener todos los registros
        const [rows] = await db.execute('SELECT * FROM datos_antropometricos');
        
        // 2. Para cada registro, actualizar con valores encriptados
        for (const row of rows) {
            await db.execute(
                `UPDATE datos_antropometricos 
                 SET cintura = ?,
                     cadera = ?,
                     busto = ?,
                     talla_camisa = ?,
                     talla_general = ?,
                     talla_zapato = ?,
                     color_ojos = ?,
                     tatuajes_marcas = ?,
                     altura = ?,
                     peso = ?
                 WHERE id = ?`,
                [
                    encrypt(row.cintura ? row.cintura.toString() : '0'),
                    encrypt(row.cadera ? row.cadera.toString() : '0'),
                    encrypt(row.busto ? row.busto.toString() : '0'),
                    encrypt(row.talla_camisa || ''),
                    encrypt(row.talla_general || ''),
                    encrypt(row.talla_zapato || ''),
                    encrypt(row.color_ojos || ''),
                    encrypt(row.tatuajes_marcas || ''),
                    encrypt(row.altura ? row.altura.toString() : '0'),
                    encrypt(row.peso ? row.peso.toString() : '0'),
                    row.id
                ]
            );
            console.log(`Registro ${row.id} encriptado correctamente`);
        }
        
        console.log('Todos los registros han sido encriptados exitosamente');
        process.exit(0);
    } catch (error) {
        console.error('Error al encriptar los datos:', error);
        process.exit(1);
    }
}

encriptarDatosAntropometricos();