// frontend/src/components/ModelCard.js
import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import Lightbox from 'yet-another-react-lightbox';

// Importar estilos
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'yet-another-react-lightbox/styles.css';
import '../styles/ModelCard.css';
import '../styles/LightboxProtection.css';

function ModelCard({ model, onDeleteModel, onViewGallery }) {
    const [isExperiencesCollapsed, setIsExperiencesCollapsed] = useState(true);
    const [isAntropometricosCollapsed, setIsAntropometricosCollapsed] = useState(true);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Función para deshabilitar click derecho en imágenes
    const handleImageContextMenu = (e) => {
      e.preventDefault();
      return false;
    };

    // Función para proteger contra intento de abrir en pestaña nueva
    const handleImageMouseDown = (e) => {
      if (e.button === 1 || (e.ctrlKey && e.button === 0) || (e.metaKey && e.button === 0)) {
        e.preventDefault();
        return false;
      }
    };

    // Función para agregar protección al Lightbox cuando se abre
    useEffect(() => {
      if (lightboxOpen) {
        // Esperar a que el Lightbox se renderice
        setTimeout(() => {
          // Buscar todas las imágenes en el lightbox
          const lightboxImages = document.querySelectorAll('[class*="lightbox"] img, [role="dialog"] img, [class*="Lightbox"] img');
          lightboxImages.forEach(img => {
            img.addEventListener('contextmenu', handleImageContextMenu);
            img.addEventListener('mousedown', handleImageMouseDown);
            img.addEventListener('auxclick', handleImageContextMenu);
            img.draggable = false;
            img.style.userSelect = 'none';
            img.style.WebkitUserSelect = 'none';
            img.style.MozUserSelect = 'none';
          });

          // Buscar el contenedor del lightbox y deshabilitar click derecho en todo
          const lightboxContainer = document.querySelector('[class*="lightbox"], [role="dialog"]');
          if (lightboxContainer) {
            lightboxContainer.addEventListener('contextmenu', handleImageContextMenu);
            lightboxContainer.addEventListener('mousedown', handleImageMouseDown);
            lightboxContainer.addEventListener('auxclick', handleImageContextMenu);
          }
        }, 100);
      }

      // Limpiar event listeners cuando se cierre
      return () => {
        const lightboxImages = document.querySelectorAll('[class*="lightbox"] img, [role="dialog"] img');
        lightboxImages.forEach(img => {
          img.removeEventListener('contextmenu', handleImageContextMenu);
          img.removeEventListener('mousedown', handleImageMouseDown);
          img.removeEventListener('auxclick', handleImageContextMenu);
        });
      };
    }, [lightboxOpen]);

    const primeraFotoUrl = model.fotos_book && model.fotos_book.length > 0
        ? `http://localhost:3001${model.fotos_book[0]}`
        : '/images/person_1.jpg';

    console.log('URL de la primera foto construida:', primeraFotoUrl);

    return (
        <div className="col">
            <div className="card h-100 border-0 shadow-sm model-card">
                <div className="card-body text-center d-flex flex-column">
                    <div className="modelo-carousel-container mb-3" style={{ width: '300px', height: '350px', margin: '0 auto' }}>
                        <Swiper
                            modules={[Navigation, Pagination]}
                            spaceBetween={0}
                            slidesPerView={1}
                            navigation
                            pagination={{ clickable: true }}
                            style={{ width: '100%', height: '100%' }}
                        >
                            {model.fotos_book && model.fotos_book.length > 0 ? (
                                model.fotos_book.map((foto, index) => (
                                    <SwiperSlide key={index}>
                                        <img
                                            src={`http://localhost:3001${foto}`}
                                            alt={`${model.nombres} ${index + 1}`}
                                            className="img-fluid rounded modelo-imagen-perfil"
                                            draggable="false"
                                            onContextMenu={handleImageContextMenu}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                cursor: 'pointer',
                                                userSelect: 'none',
                                                WebkitUserSelect: 'none'
                                            }}
                                            onClick={() => {
                                                setCurrentImageIndex(index);
                                                setLightboxOpen(true);
                                            }}
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = '/images/person_1.jpg';
                                            }}
                                        />
                                    </SwiperSlide>
                                ))
                            ) : (
                                <SwiperSlide>
                                    <img
                                        src="/images/person_1.jpg"
                                        alt="Default"
                                        className="img-fluid rounded modelo-imagen-perfil"
                                        draggable="false"
                                        onContextMenu={handleImageContextMenu}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            userSelect: 'none',
                                            WebkitUserSelect: 'none'
                                        }}
                                    />
                                </SwiperSlide>
                            )}
                        </Swiper>
                    </div>
                    
                    <Lightbox
                        open={lightboxOpen}
                        close={() => setLightboxOpen(false)}
                        index={currentImageIndex}
                        slides={model.fotos_book?.map(foto => ({ src: `http://localhost:3001${foto}` })) || []}
                    />

                    <h5 className="card-title text-primary mt-2 mb-1">
                        {model.nombres} {model.apellido_paterno} {model.apellido_materno}
                    </h5>
                    <p className="card-text text-muted small mb-2">
                        {model.sexo} | {model.edad} años
                        <br />Estado: <span className={`badge ${model.estado === 'Disponible' ? 'bg-success' : 'bg-warning'}`}>{model.estado}</span>
                        <br />Celular: {model.celular}
                        <br />Email: {model.email_contacto}
                    </p>

                    {model.redes_sociales && model.redes_sociales.instagram && (
                        <a href={model.redes_sociales.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-danger btn-sm mx-1 mb-2 d-inline-flex align-items-center justify-content-center">
                            <i className="fab fa-instagram me-2"></i> Instagram
                        </a>
                    )}

                    {/* Botón Ver Galería - AHORA LLAMA A onViewGallery */}
                    {model.fotos_book && model.fotos_book.length > 1 && (
                        <button
                            className="btn btn-success btn-sm mx-1 mb-2"
                            onClick={() => onViewGallery(model.id, model.fotos_book)} // Pasa el ID del modelo y sus fotos
                        >
                            <i className="fas fa-images me-2"></i> Ver Galería
                        </button>
                    )}

                    {model.datos_antropometricos && (
                        <div className="mt-3 text-start border-top pt-3">
                            <h6 className="text-secondary d-flex justify-content-between align-items-center">
                                Datos Antropométricos:
                                <button
                                    className="btn btn-sm text-secondary"
                                    onClick={() => setIsAntropometricosCollapsed(!isAntropometricosCollapsed)}
                                    aria-expanded={!isAntropometricosCollapsed}
                                    aria-controls={`collapseAntropometricos-${model.id}`}
                                >
                                    {isAntropometricosCollapsed ? (
                                        <i className="fas fa-chevron-down"></i>
                                    ) : (
                                        <i className="fas fa-chevron-up"></i>
                                    )}
                                </button>
                            </h6>
                            <div className={`collapse ${!isAntropometricosCollapsed ? 'show' : ''}`} id={`collapseAntropometricos-${model.id}`}>
                                <ul className="list-unstyled small mb-0">
                                    {model.datos_antropometricos.altura && (
                                        <li><strong>Altura:</strong> {model.datos_antropometricos.altura} cm</li>
                                    )}
                                    {model.datos_antropometricos.peso && (
                                        <li><strong>Peso:</strong> {model.datos_antropometricos.peso} kg</li>
                                    )}
                                    {model.datos_antropometricos.busto && (
                                        <li><strong>Busto:</strong> {model.datos_antropometricos.busto} cm</li>
                                    )}
                                    {model.datos_antropometricos.cintura && (
                                        <li><strong>Cintura:</strong> {model.datos_antropometricos.cintura} cm</li>
                                    )}
                                    {model.datos_antropometricos.cadera && (
                                        <li><strong>Cadera:</strong> {model.datos_antropometricos.cadera} cm</li>
                                    )}
                                    {model.datos_antropometricos.talla_camisa && (
                                        <li><strong>Talla Camisa:</strong> {model.datos_antropometricos.talla_camisa}</li>
                                    )}
                                    {model.datos_antropometricos.talla_general && (
                                        <li><strong>Talla General:</strong> {model.datos_antropometricos.talla_general}</li>
                                    )}
                                    {model.datos_antropometricos.talla_zapato && (
                                        <li><strong>Talla Zapato:</strong> {model.datos_antropometricos.talla_zapato}</li>
                                    )}
                                    {model.datos_antropometricos.color_ojos && (
                                        <li><strong>Color de Ojos:</strong> {model.datos_antropometricos.color_ojos}</li>
                                    )}
                                    {model.datos_antropometricos.tatuajes_marcas && (
                                        <li><strong>Tatuajes/Marcas:</strong> {model.datos_antropometricos.tatuajes_marcas}</li>
                                    )}
                                </ul>
                            </div>
                            {isAntropometricosCollapsed && (
                                <p className="small text-muted mt-2 mb-0">
                                    Haz clic para ver los datos antropométricos
                                </p>
                            )}
                        </div>
                    )}

                    {model.experiencias && model.experiencias.length > 0 && (
                        <div className="mt-3 text-start border-top pt-3">
                            <h6 className="text-secondary d-flex justify-content-between align-items-center">
                                Experiencias:
                                <button
                                    className="btn btn-sm text-secondary"
                                    onClick={() => setIsExperiencesCollapsed(!isExperiencesCollapsed)}
                                    aria-expanded={!isExperiencesCollapsed}
                                    aria-controls={`collapseExperiences-${model.id}`}
                                >
                                    {isExperiencesCollapsed ? (
                                        <i className="fas fa-chevron-down"></i>
                                    ) : (
                                        <i className="fas fa-chevron-up"></i>
                                    )}
                                </button>
                            </h6>
                            <div className={`collapse ${!isExperiencesCollapsed ? 'show' : ''}`} id={`collapseExperiences-${model.id}`}>
                                <ul className="list-unstyled small mb-0">
                                    {model.experiencias.map((exp, index) => (
                                        <li key={exp.id || index} className="mb-1">
                                            <strong>{exp.titulo}</strong> {exp.fecha_evento ? `(${new Date(exp.fecha_evento).toLocaleDateString()})` : ''}
                                            <br />{exp.descripcion}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {isExperiencesCollapsed && model.experiencias.length > 2 && (
                                <p className="small text-muted mt-2 mb-0">
                                    Haz clic para ver más experiencias.
                                </p>
                            )}
                        </div>
                    )}

                    <button
                        className="btn btn-danger btn-sm mt-3"
                        onClick={() => onDeleteModel(model)}
                    >
                        <i className="fas fa-trash-alt me-2"></i>Eliminar Modelo
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ModelCard;