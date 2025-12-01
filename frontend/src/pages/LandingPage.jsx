import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/LandingPage.css';

function LandingPage() {
    const [modelos, setModelos] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchModelos = async () => {
            try {
                const response = await axios.get('http://localhost:3001/api/modelos');
                // Tomar solo las primeras 6 modelos para la galería
                setModelos(response.data.slice(0, 6));
            } catch (error) {
                console.error('Error al cargar modelos:', error);
            }
        };
        fetchModelos();
    }, []);

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1>Soul Aldana Models</h1>
                    <p>Descubre el talento que tu marca necesita</p>
                    <button className="cta-button" onClick={() => navigate('/web/postulacion')}>
                        ¡Únete a Nosotros!
                    </button>
                </div>
            </section>

            {/* Servicios */}
            <section className="services">
                <h2>Nuestros Servicios</h2>
                <div className="services-grid">
                    <div className="service-card">
                        <i className="fas fa-camera"></i>
                        <h3>Fotografía</h3>
                        <p>Sesiones fotográficas profesionales para marcas y publicidad</p>
                    </div>
                    <div className="service-card">
                        <i className="fas fa-video"></i>
                        <h3>Pasarela</h3>
                        <p>Modelos profesionales para tus eventos de moda</p>
                    </div>
                    <div className="service-card">
                        <i className="fas fa-ad"></i>
                        <h3>Publicidad</h3>
                        <p>Campañas publicitarias y marketing digital</p>
                    </div>
                </div>
            </section>

            {/* Por qué elegirnos */}
            <section className="why-us">
                <h2>¿Por qué elegirnos?</h2>
                <div className="features-grid">
                    <div className="feature">
                        <i className="fas fa-star"></i>
                        <h3>Experiencia</h3>
                        <p>Más de 10 años en la industria del modelaje</p>
                    </div>
                    <div className="feature">
                        <i className="fas fa-users"></i>
                        <h3>Diversidad</h3>
                        <p>Amplio catálogo de modelos para todo tipo de proyectos</p>
                    </div>
                    <div className="feature">
                        <i className="fas fa-check-circle"></i>
                        <h3>Profesionalismo</h3>
                        <p>Garantizamos la calidad y puntualidad en cada proyecto</p>
                    </div>
                    <div className="feature">
                        <i className="fas fa-handshake"></i>
                        <h3>Compromiso</h3>
                        <p>Atención personalizada y seguimiento constante</p>
                    </div>
                </div>
            </section>

            {/* Galería */}
            <section className="gallery">
                <h2>Nuestras Modelos Destacadas</h2>
                <div className="gallery-grid">
                    {modelos.map((modelo) => {
                        // Obtener la primera foto del book o usar una imagen por defecto
                        const fotoUrl = modelo.fotos_book && modelo.fotos_book.length > 0
                            ? `http://localhost:3001${modelo.fotos_book[0]}`
                            : '/images/person_1.jpg';
                            
                        return (
                            <div key={modelo.id} className="gallery-item">
                                <div 
                                    className="gallery-image" 
                                    style={{
                                        backgroundImage: `url(${fotoUrl})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center'
                                    }}
                                >
                                    <div className="image-overlay">
                                        <span>{modelo.nombres} {modelo.apellido_paterno}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Testimonios */}
            <section className="testimonials">
                <h2>Lo que dicen nuestros clientes</h2>
                <div className="testimonials-grid">
                    <div className="testimonial-card">
                        <div className="testimonial-content">
                            <i className="fas fa-quote-left"></i>
                            <p>"Excelente servicio y profesionalismo en cada proyecto"</p>
                            <h4>María González</h4>
                            <p className="company">Directora de Marketing, Fashion Style</p>
                        </div>
                    </div>
                    <div className="testimonial-card">
                        <div className="testimonial-content">
                            <i className="fas fa-quote-left"></i>
                            <p>"Las mejores modelos para nuestras campañas publicitarias"</p>
                            <h4>Carlos Pérez</h4>
                            <p className="company">Director Creativo, Agencia Publicidad</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contacto */}
            <section className="contact">
                <h2>¿Listo para trabajar con nosotros?</h2>
                <div className="contact-container">
                    <div className="contact-info">
                        <h3>Información de Contacto</h3>
                        <p><i className="fas fa-map-marker-alt"></i> Avenida 16 de Julio Prado - Ex hotel Plaza</p>
                        <p><i className="fas fa-phone"></i> 61148795</p>
                        <p><i className="fas fa-envelope"></i> msoulaldana@gmail.com</p>
                        <div className="social-links">
                            <a href="#"><i className="fab fa-facebook"></i></a>
                            <a href="#"><i className="fab fa-instagram"></i></a>
                            <a href="#"><i className="fab fa-linkedin"></i></a>
                        </div>
                    </div>
                    <div className="contact-form">
                        <button 
                            className="apply-button"
                            onClick={() => navigate('/web/postulacion')}
                        >
                            Postula como Modelo
                        </button>
                        <Link to="/login" className="login-link">
                            Acceso Clientes
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <div className="footer-content">
                    <div className="footer-logo">
                        <h3>Soul Aldana Models</h3>
                    </div>
                    <div className="footer-links">
                        <a href="#">Términos y Condiciones</a>
                        <a href="#">Política de Privacidad</a>
                        <a href="#">Contacto</a>
                    </div>
                    <div className="footer-social">
                        <a href="#"><i className="fab fa-facebook"></i></a>
                        <a href="#"><i className="fab fa-instagram"></i></a>
                        <a href="#"><i className="fab fa-linkedin"></i></a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2025 Soul Aldana Models. Todos los derechos reservados.</p>
                </div>
            </footer>


        </div>
    );
}

export default LandingPage;