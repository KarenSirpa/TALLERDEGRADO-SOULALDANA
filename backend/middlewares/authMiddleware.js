const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
    try {
        // Obtener el token del header
        const token = req.headers.authorization?.split(' ')[1];
        
        if (!token) {
            return res.status(401).json({ mensaje: 'No se proporcionó token de autenticación' });
        }

        try {
            // Verificar el token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.usuarioId = decoded.id;
            next();
        } catch (error) {
            return res.status(401).json({ mensaje: 'Token inválido o expirado' });
        }
    } catch (error) {
        return res.status(500).json({ mensaje: 'Error en la autenticación' });
    }
};

module.exports = authMiddleware;