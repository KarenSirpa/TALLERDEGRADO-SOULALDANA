import React, { useState, useEffect } from 'react';
import { getClientes, createCliente, updateCliente, deleteCliente } from '../services/api';
import ClienteModal from './ClienteModal';
import ContratoModal from './ContratoModal';
import VerContratosModal from './VerContratosModal';
import styles from '../styles/Clientes.module.css';

function Clientes() {
    const [clientes, setClientes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [showContratoModal, setShowContratoModal] = useState(false);
    const [showContratosModal, setShowContratosModal] = useState(false);
    const [selectedCliente, setSelectedCliente] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [successMessage, setSuccessMessage] = useState('');
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [clienteToDelete, setClienteToDelete] = useState(null);

    // Cargar clientes
    const fetchClientes = async (page = 1) => {
        try {
            setLoading(true);
            const response = await getClientes(page);
            setClientes(response.data);
            setTotalPages(response.meta.totalPages);
            setCurrentPage(page);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchClientes();
    }, []);

    // Manejadores para el CRUD
    const handleCreate = async (clienteData) => {
        try {
            await createCliente(clienteData);
            setShowModal(false);
            setSuccessMessage('Cliente creado exitosamente');
            setTimeout(() => setSuccessMessage(''), 3000); // Cerrar después de 3 segundos
            fetchClientes(currentPage);
        } catch (error) {
            setError(error.message);
            setTimeout(() => setError(null), 3000); // Cerrar después de 3 segundos
        }
    };

    const handleUpdate = async (id, clienteData) => {
        try {
            await updateCliente(id, clienteData);
            setShowModal(false);
            setSuccessMessage('Cliente actualizado exitosamente');
            setTimeout(() => setSuccessMessage(''), 3000);
            fetchClientes(currentPage);
        } catch (error) {
            setError(error.message);
            setTimeout(() => setError(null), 3000);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteCliente(id);
            setSuccessMessage('Cliente eliminado exitosamente');
            setTimeout(() => setSuccessMessage(''), 3000);
            fetchClientes(currentPage);
        } catch (error) {
            setError(error.message);
            setTimeout(() => setError(null), 3000);
        } finally {
            setShowDeleteConfirm(false);
            setClienteToDelete(null);
        }
    };

    // Manejadores de modal
    const handleOpenModal = (cliente = null) => {
        setSelectedCliente(cliente);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setSelectedCliente(null);
        setShowModal(false);
    };

    // Renderizar paginación
    const renderPagination = () => {
        const pages = [];
        for (let i = 1; i <= totalPages; i++) {
            pages.push(
                <button
                    key={i}
                    className={`${styles['pagination-btn']} ${currentPage === i ? styles.active : ''}`}
                    onClick={() => fetchClientes(i)}
                >
                    {i}
                </button>
            );
        }
        return pages;
    };

    return (
        <div className={styles.clientesContainer}>
            <div className={styles.headerSection}>
                <div className={styles.headerContent}>
                    <h2>
                        <i className="fas fa-users me-2"></i>
                        Gestión de Clientes
                    </h2>
                    <button
                        className={styles['btn-nuevo-cliente']}
                        onClick={() => handleOpenModal()}
                    >
                        <i className="fas fa-plus me-2"></i>
                        Nuevo Cliente
                    </button>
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

            {/* Tabla de clientes */}
            {loading ? (
                <div className={styles.loadingContainer}>
                    <div                 className={styles['spinner-border']} role="status"></div>
                    <span                 className={styles['loading-text']}>Cargando clientes...</span>
                </div>
            ) : (
                <>
                    <div className={`${styles['section-container']} ${styles['table-container']}`}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombres</th>
                                    <th>Apellidos</th>
                                    <th>Teléfono</th>
                                    <th>Correo</th>
                                    <th>Empresa</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {clientes.length === 0 ? (
                                    <tr>
                                        <td colSpan="7">
                                                                        <div className={styles.noRecords}>
                                                <i className="fas fa-folder-open"></i>
                                                <p>No hay registros de clientes disponibles</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    clientes.map((cliente) => (
                                        <tr key={cliente.id}>
                                            <td>{cliente.id}</td>
                                            <td>{cliente.nombres}</td>
                                            <td>{cliente.apellidos}</td>
                                            <td>{cliente.telefono}</td>
                                            <td>{cliente.correo}</td>
                                            <td>{cliente.empresa}</td>
                                            <td>
                                                                <div className={styles['btn-group']}>
                                                    <button
                                                        className={`${styles['btn-action']} ${styles['btn-ver-contratos']}`}
                                                        onClick={() => {
                                                            setSelectedCliente(cliente);
                                                            setShowContratosModal(true);
                                                        }}
                                                        title="Ver contratos"
                                                    >
                                                        <i className="fas fa-file-contract"></i>
                                                    </button>
                                                    <button
                                                        className={`${styles['btn-action']} ${styles['btn-add-contrato']}`}
                                                        onClick={() => {
                                                            setSelectedCliente(cliente);
                                                            setShowContratoModal(true);
                                                        }}
                                                        title="Nuevo contrato"
                                                    >
                                                        <i className="fas fa-plus"></i>
                                                    </button>
                                                    <button
                                                        className={`${styles['btn-action']} ${styles['btn-edit']}`}
                                                        onClick={() => handleOpenModal(cliente)}
                                                        title="Editar cliente"
                                                    >
                                                        <i className="fas fa-edit"></i>
                                                    </button>
                                                    <button
                                                        className={`${styles['btn-action']} ${styles['btn-delete']}`}
                                                        onClick={() => {
                                                            setClienteToDelete(cliente);
                                                            setShowDeleteConfirm(true);
                                                        }}
                                                        title="Eliminar cliente"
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
                    {clientes.length > 0 && (
                        <div className={styles['pagination-container']}>
                            {renderPagination()}
                        </div>
                    )}
                </>
            )}

            {/* Modal de cliente */}
            <ClienteModal
                show={showModal}
                onHide={handleCloseModal}
                cliente={selectedCliente}
                onSubmit={selectedCliente ? handleUpdate : handleCreate}
            />

            {/* Modal de nuevo contrato */}
            <ContratoModal
                show={showContratoModal}
                onHide={() => setShowContratoModal(false)}
                cliente={selectedCliente}
                onSubmit={() => {
                    setShowContratoModal(false);
                    setShowContratosModal(true);
                }}
            />

            {/* Modal de ver contratos */}
            <VerContratosModal
                show={showContratosModal}
                onHide={() => setShowContratosModal(false)}
                cliente={selectedCliente}
            />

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
                                ¿Estás seguro que deseas eliminar al cliente <strong>{clienteToDelete?.nombres} {clienteToDelete?.apellidos}</strong>?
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
                                onClick={() => handleDelete(clienteToDelete?.id)}
                            >
                                <i className="fas fa-trash-alt me-2"></i>
                                Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {showDeleteConfirm && <div className="modal-backdrop fade show"></div>}
        </div>
    );
}

export default Clientes;