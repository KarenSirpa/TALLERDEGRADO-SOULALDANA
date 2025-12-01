const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

// Función auxiliar para obtener usuario por ID
async function getUserById(id) {
    const [rows] = await db.query(
        'SELECT id, nombre, email, rol_id FROM usuarios WHERE id = ?',
        [id]
    );
    return rows[0];
}

exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Buscar usuario por email
        const [usuarios] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
        
        if (usuarios.length === 0) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        const usuario = usuarios[0];
        let isValidPassword = false;

        // Verificar si la contraseña está encriptada
        if (usuario.password.startsWith('$2')) {
            // Contraseña encriptada - usar bcrypt.compare
            isValidPassword = await bcrypt.compare(password, usuario.password);
        } else {
            // Contraseña sin encriptar - comparación directa y actualización
            isValidPassword = password === usuario.password;
            
            if (isValidPassword) {
                // Encriptar la contraseña para futuros logins
                const hashedPassword = await bcrypt.hash(password, 10);
                await db.query('UPDATE usuarios SET password = ? WHERE id = ?', [hashedPassword, usuario.id]);
            }
        }

        if (!isValidPassword) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        // Generar token JWT
        const token = jwt.sign(
            { 
                id: usuario.id,
                rol_id: usuario.rol_id
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        // Enviar respuesta exitosa
        res.json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol_id: usuario.rol_id
            }
        });

    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};

// Verificar token y devolver información del usuario
exports.verificarToken = async (req, res) => {
    try {
        // El middleware authMiddleware ya verificó el token y añadió req.usuarioId
        const usuario = await getUserById(req.usuarioId);
        
        if (!usuario) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        res.json({
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol_id: usuario.rol_id
            }
        });
    } catch (error) {
        console.error('Error en verificación de token:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
};