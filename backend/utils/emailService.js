const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: 'mail.victorguzmanfotografia.com',
    port: 465,
    secure: true, 
    auth: {
        user: 'noreply@victorguzmanfotografia.com',
        pass: 'Restaurante@2025'
    },
    tls: {
        rejectUnauthorized: false 
    },
    debug: true,
    logger: true
});

transporter.verify(function(error, success) {
    if (error) {
        console.error('Error en la configuración del servidor de correo:', error);
    } else {
        console.log('Servidor listo para enviar correos');
    }
});

const enviarCorreoPostulacion = async (destinatario, nombre) => {
    console.log('Intentando enviar correo de postulación a:', destinatario);
    try {
        const info = await transporter.sendMail({
            from: '"" <noreply@victorguzmanfotografia.com>',
            to: destinatario,
            subject: 'Confirmación de Solicitud - Soul Aldana',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #8B4513;">¡Gracias por tu solicitud!</h2>
                    <p>Hola ${nombre},</p>
                    <p>Hemos recibido tu solicitud para formar parte de nuestro equipo. 
                    Queremos agradecerte por tu interés en nuestro equipo.</p>
                    <p>Nuestro equipo revisará tu postulación y te contactaremos pronto con una respuesta.</p>
                    <p>Si tienes alguna pregunta mientras tanto, no dudes en contactarnos.</p>
                    <div style="margin: 20px 0; padding: 15px; background-color: #f8f9fa; border-radius: 5px;">
                        <p style="margin: 0; color: #666;">
                            <strong>Siguiente paso:</strong> Revisaremos tus fotos y datos proporcionados.
                        </p>
                    </div>
                    <p>Saludos cordiales,<br>Equipo SOUL</p>
                </div>
            `
        });
        console.log('Correo enviado exitosamente:', info.response);
        console.log('ID del mensaje:', info.messageId);
        return true;
    } catch (error) {
        console.error('Error detallado al enviar correo de postulación:', {
            error: error.message,
            stack: error.stack,
            code: error.code,
            command: error.command
        });
        return false;
    }
};

const enviarCorreoAceptacion = async (destinatario, nombre) => {
    try {
        const info = await transporter.sendMail({
            from: '"Soul Aldana" <noreply@victorguzmanfotografia.com>',
            to: destinatario,
            subject: '¡Felicitaciones! Tu postulación ha sido aceptada - SOUL',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #7b569f;">¡Bienvenida a SOUL!</h2>
                    <p>¡Felicitaciones ${nombre}!</p>
                    <p>Nos complace informarte que tu postulación ha sido <strong>ACEPTADA</strong>. 
                    Estamos emocionados de tenerte como parte de nuestra agencia.</p>
                    <p>Próximos pasos:</p>
                    <ul style="list-style-type: none; padding-left: 0;">
                        <li style="margin-bottom: 10px; padding-left: 20px; position: relative;">
                            ✓ <span style="margin-left: 10px;">Te contactaremos pronto para coordinar una reunión inicial</span>
                        </li>
                        <li style="margin-bottom: 10px; padding-left: 20px; position: relative;">
                            ✓ <span style="margin-left: 10px;">Revisaremos los detalles de tu portafolio</span>
                        </li>
                        <li style="margin-bottom: 10px; padding-left: 20px; position: relative;">
                            ✓ <span style="margin-left: 10px;">Comenzaremos a buscar oportunidades para ti</span>
                        </li>
                    </ul>
                    <div style="margin: 20px 0; padding: 15px; background-color: #f8f9fa; border-radius: 5px;">
                        <p style="margin: 0; color: #666;">
                            <strong>Importante:</strong> Mantén tus datos de contacto actualizados y revisa tu correo regularmente.
                        </p>
                    </div>
                    <p>Si tienes alguna pregunta, no dudes en contactarnos.</p>
                    <p>¡Bienvenida al equipo!<br>Equipo SOUL</p>
                </div>
            `
        });
        console.log('Correo de aceptación enviado exitosamente:', info.response);
        console.log('ID del mensaje de aceptación:', info.messageId);
        return true;
    } catch (error) {
        console.error('Error detallado al enviar correo de aceptación:', {
            error: error.message,
            stack: error.stack,
            code: error.code,
            command: error.command
        });
        return false;
    }
};

module.exports = {
    enviarCorreoPostulacion,
    enviarCorreoAceptacion
};