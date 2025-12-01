const db = require('../config/db');
const bcrypt = require('bcrypt');

async function encriptarPasswordsExistentes() {
    try {
        console.log('🔄 Iniciando proceso de encriptación de contraseñas...');
        
        // Obtener todos los usuarios
        const [usuarios] = await db.query('SELECT id, email, password FROM usuarios');
        console.log(`📋 Encontrados ${usuarios.length} usuarios para procesar`);
        
        // Para cada usuario, encriptar su contraseña y actualizarla
        for (const usuario of usuarios) {
            try {
                // Verificar si la contraseña ya está encriptada
                if (usuario.password.startsWith('$2')) {
                    console.log(`⏭️ Usuario ${usuario.email}: contraseña ya está encriptada, saltando...`);
                    continue;
                }

                const hashedPassword = await bcrypt.hash(usuario.password, 10);
                await db.query('UPDATE usuarios SET password = ? WHERE id = ?', [hashedPassword, usuario.id]);
                console.log(`✅ Usuario ${usuario.email}: contraseña encriptada exitosamente`);
            } catch (error) {
                console.error(`❌ Error al procesar usuario ${usuario.email}:`, error.message);
            }
        }
        
        console.log('🎉 Proceso completado exitosamente');
        setTimeout(() => process.exit(0), 1000); // Dar tiempo para que se complete la conexión pool
    } catch (error) {
        console.error('❌ Error en el proceso de encriptación:', error);
        process.exit(1);
    }
}

// Ejecutar el script
console.log('🔐 Script de encriptación de contraseñas');
encriptarPasswordsExistentes();