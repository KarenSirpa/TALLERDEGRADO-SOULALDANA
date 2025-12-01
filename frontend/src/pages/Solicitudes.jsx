import React, { useState, useEffect } from 'react';
import API from '../services/api';
import ConfirmModal from '../components/ConfirmModal';
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import styles from '../styles/Solicitudes.module.css';

function Solicitudes() {
    const [solicitudes, setSolicitudes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [solicitudToDelete, setSolicitudToDelete] = useState(null);
    const [lightbox, setLightbox] = useState({
        open: false,
        index: 0,
        slides: []
    });

    const fetchSolicitudes = async (page = 1) => {
        try {
            setLoading(true);
            const response = await API.get('/solicitudes', { params: { page } });
            setSolicitudes(response.data.solicitudes);
            setTotalPages(response.data.totalPages || 1);
            setCurrentPage(page);
        } catch (error) {
            setError('Error al cargar las solicitudes');
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSolicitudes();
    }, []);

    const handleAction = async (action, solicitud) => {
        try {
            let message = '';
            if (action === 'aceptar') {
                await API.put(`/solicitudes/${solicitud.id}/aceptar`);
                message = 'Solicitud aceptada exitosamente';
            } else if (action === 'rechazar') {
                await API.put(`/solicitudes/${solicitud.id}/rechazar`);
                message = 'Solicitud rechazada exitosamente';
            }
            setSuccessMessage(message);
            setTimeout(() => setSuccessMessage(''), 3000);
            fetchSolicitudes(currentPage);
        } catch (error) {
            setError('Error al procesar la solicitud');
            setTimeout(() => setError(null), 3000);
            console.error('Error:', error);
        }
    };

    const handleDelete = async () => {
        if (!solicitudToDelete) return;
        try {
            await API.delete(`/solicitudes/${solicitudToDelete.id}`);
            setSuccessMessage('Solicitud eliminada exitosamente');
            setTimeout(() => setSuccessMessage(''), 3000);
            fetchSolicitudes(currentPage);
        } catch (error) {
            setError('Error al eliminar la solicitud');
            setTimeout(() => setError(null), 3000);
            console.error('Error:', error);
        } finally {
            setShowDeleteConfirm(false);
            setSolicitudToDelete(null);
        }
    };

    const renderPagination = () => {
        const pages = [];
        for (let i = 1; i <= totalPages; i++) {
            pages.push(
                <button
                    key={i}
                    className={`${styles['pagination-btn']} ${currentPage === i ? styles['active'] : ''}`}
                    onClick={() => fetchSolicitudes(i)}
                >
                    {i}
                </button>
            );
        }
        return pages;
    };

    return (
        <div className={styles['solicitudes-container']}>
            <div className={styles['header-section']}>
                <div className={styles['header-content']}>
                    <h2>
                        <i className="fas fa-clipboard-list me-2"></i>
                        Gestión de Solicitudes
                    </h2>
                </div>
            </div>

            {/* Mensajes de éxito/error */}
            {successMessage && (
                <div className={`${styles.alert} ${styles['alert-success']}`}>
                    <i className="fas fa-check-circle me-2"></i>
                    {successMessage}
                    <button
                        type="button"
                        className="btn-close"
                        onClick={() => setSuccessMessage('')}
                    ></button>
                </div>
            )}

            {error && (
                <div className={`${styles.alert} ${styles['alert-danger']}`}>
                    <i className="fas fa-exclamation-circle me-2"></i>
                    {error}
                    <button
                        type="button"
                        className="btn-close"
                        onClick={() => setError(null)}
                    ></button>
                </div>
            )}

            {loading ? (
                <div className={styles['loading-container']}>
                    <div className={styles['spinner-border']} role="status"></div>
                    <span className={styles['loading-text']}>Cargando solicitudes...</span>
                </div>
            ) : (
                <>
                    <div className={`${styles['section-container']} ${styles['table-container']}`}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Fecha</th>
                                    <th>Nombre</th>
                                    <th>Contacto</th>
                                    <th>Estado</th>
                                    <th>Fotos</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {solicitudes.length === 0 ? (
                                    <tr>
                                        <td colSpan="6">
                                            <div className={styles['empty-state']}>
                                                <i className="fas fa-folder-open"></i>
                                                <p>No hay solicitudes disponibles</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    solicitudes.map((solicitud) => (
                                        <tr key={solicitud.id}>
                                            <td>{solicitud.fecha}</td>
                                            <td>{solicitud.nombre_completo}</td>
                                            <td>
                                                <div>{solicitud.celular}</div>
                                                <div>{solicitud.email_contacto}</div>
                                            </td>
                                            <td>
                                                <span className={`badge bg-${
                                                    solicitud.estado === 'pendiente' ? 'warning' :
                                                    solicitud.estado === 'aceptado' ? 'success' : 'danger'
                                                }`}>
                                                    {solicitud.estado.toUpperCase()}
                                                </span>
                                            </td>
                                            <td>
                                                <div className={styles['fotos-preview']}>
                                                    {solicitud.fotos_book?.map((foto, index) => (
                                                        <img
                                                            key={index}
                                                            src={`http://localhost:3001${foto}`}
                                                            alt={`Foto ${index + 1}`}
                                                            className={styles['foto-thumbnail']}
                                                            onClick={() => {
                                                                const slides = solicitud.fotos_book.map(f => ({
                                                                    src: `http://localhost:3001${f}`,
                                                                    alt: `Foto de la solicitud`
                                                                }));
                                                                setLightbox({
                                                                    open: true,
                                                                    index: index,
                                                                    slides: slides
                                                                });
                                                            }}
                                                        />
                                                    ))}
                                                </div>
                                            </td>
                                            <td>
                                                <div className={styles['btn-group']}>
                                                    <button
                                                        className={`${styles['btn-action']} ${styles['btn-success']}`}
                                                        onClick={() => handleAction('aceptar', solicitud)}
                                                        disabled={solicitud.estado !== 'pendiente'}
                                                        title="Aceptar solicitud"
                                                    >
                                                        <i className="fas fa-check"></i>
                                                    </button>
                                                    <button
                                                        className={`${styles['btn-action']} ${styles['btn-warning']}`}
                                                        onClick={() => handleAction('rechazar', solicitud)}
                                                        disabled={solicitud.estado !== 'pendiente'}
                                                        title="Rechazar solicitud"
                                                    >
                                                        <i className="fas fa-times"></i>
                                                    </button>
                                                    <button
                                                        className={`${styles['btn-action']} ${styles['btn-danger']}`}
                                                        onClick={() => {
                                                            setSolicitudToDelete(solicitud);
                                                            setShowDeleteConfirm(true);
                                                        }}
                                                        title="Eliminar solicitud"
                                                    >
                                                        <i className="fas fa-trash"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Paginación */}
                    {solicitudes.length > 0 && (
                        <div className={styles['pagination-container']}>
                            {renderPagination()}
                        </div>
                    )}
                </>
            )}

            {/* Modal de confirmación de eliminación */}
            <div className={`modal fade ${showDeleteConfirm ? 'show' : ''}`} 
                style={{ display: showDeleteConfirm ? 'block' : 'none' }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">
                                <i className="fas fa-exclamation-triangle me-2"></i>
                                Confirmar Eliminación
                            </h5>
                            <button type="button" className="btn-close" onClick={() => setShowDeleteConfirm(false)}></button>
                        </div>
                        <div className="modal-body">
                            <p className="text-center mb-0">
                                ¿Estás seguro que deseas eliminar la solicitud de <strong>{solicitudToDelete?.nombre_completo}</strong>?
                            </p>
                        </div>
                        <div className="modal-footer">
                            <button 
                                type="button" 
                                className="btn-action" 
                                onClick={() => setShowDeleteConfirm(false)}
                            >
                                <i className="fas fa-times me-2"></i>
                                Cancelar
                            </button>
                            <button 
                                type="button" 
                                className="btn-action btn-delete"
                                onClick={handleDelete}
                            >
                                <i className="fas fa-trash-alt me-2"></i>
                                Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {showDeleteConfirm && <div className="modal-backdrop fade show"></div>}

            {/* Lightbox para las imágenes */}
            <Lightbox
                open={lightbox.open}
                close={() => setLightbox({ ...lightbox, open: false })}
                index={lightbox.index}
                slides={lightbox.slides}
                styles={{
                    container: { backgroundColor: "rgba(0, 0, 0, .8)" }
                }}
            />
        </div>
    );
}

export default Solicitudes;