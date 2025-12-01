import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { getContratosByCliente, finalizarContrato, finalizarModeloEnContrato } from '../services/api';
import ConfirmFinalizarModal from '../components/ConfirmFinalizarModal';
import '../styles/VerContratosModal.css';

function VerContratosModal({ show, onHide, cliente }) {
    const [contratos, setContratos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [confirmModal, setConfirmModal] = useState({
        show: false,
        title: '',
        message: '',
        onConfirm: null,
        loading: false
    });

    useEffect(() => {
        if (show && cliente) {
            cargarContratos();
        }
    }, [show, cliente]);

    const cargarContratos = async () => {
        setLoading(true);
        try {
            const data = await getContratosByCliente(cliente.id);
            if (data.success) {
                setContratos(data.contratos);
            }
        } catch (error) {
            console.error('Error al cargar contratos:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFinalizarContrato = async (contratoId) => {
        if (!window.confirm('¿Está seguro de finalizar este contrato? Las modelos vinculadas volverán a estar disponibles.')) {
            return;
        }

        try {
            const data = await finalizarContrato(contratoId);
            if (data.success) {
                await cargarContratos();
            }
        } catch (error) {
            console.error('Error al finalizar contrato:', error);
        }
    };

    const handleFinalizarModelo = (contratoId, modeloId, nombreModelo) => {
        setConfirmModal({
            show: true,
            title: 'Finalizar Participación',
            message: `¿Está seguro de finalizar la participación de ${nombreModelo} en este contrato?`,
            loading: false,
            onConfirm: async () => {
                setConfirmModal(prev => ({ ...prev, loading: true }));
                try {
                    const data = await finalizarModeloEnContrato(contratoId, modeloId);
                    if (data.success) {
                        await cargarContratos();
                        setConfirmModal(prev => ({ ...prev, show: false }));
                    }
                } catch (error) {
                    console.error('Error al finalizar modelo en contrato:', error);
                } finally {
                    setConfirmModal(prev => ({ ...prev, loading: false }));
                }
            }
        });
    };

    if (!show) return null;

    return (
        <>
            <div className="modal fade show" style={{ display: 'block' }}>
                <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">
                                <i className="fas fa-file-contract me-2"></i>
                                Contratos de {cliente?.nombres} {cliente?.apellidos}
                            </h5>
                            <button type="button" className="btn-close" onClick={onHide}></button>
                        </div>
                        <div className="modal-body">
                            {loading ? (
                                <div className="text-center py-4">
                                    <div className="spinner-border text-primary" role="status">
                                        <span className="visually-hidden">Cargando...</span>
                                    </div>
                                </div>
                            ) : contratos.length === 0 ? (
                                <div className="text-center py-4">
                                    <i className="fas fa-file-contract fa-3x text-muted mb-3"></i>
                                    <p className="text-muted">No hay contratos registrados para este cliente.</p>
                                </div>
                            ) : (
                                <div className="contratos-list">
                                    {contratos.map(contrato => (
                                        <div key={contrato.id} className="contrato-card">
                                            <div className="contrato-header">
                                                <h6>
                                                    <i className="fas fa-calendar me-2"></i>
                                                    Contrato #{contrato.id}
                                                </h6>
                                                <button
                                                    className="btn-finalizar"
                                                    onClick={() => handleFinalizarContrato(contrato.id)}
                                                    disabled={contrato.fecha_fin}
                                                >
                                                    <i className="fas fa-check-circle"></i>
                                                    Finalizar Contrato
                                                </button>
                                            </div>
                                            <div className="contrato-details">
                                                <div className="contrato-dates">
                                                    <div>
                                                        <strong>Fecha:</strong> {format(new Date(contrato.fecha), 'dd/MM/yyyy')}
                                                    </div>
                                                    <div>
                                                        <strong>Inicio:</strong> {format(new Date(contrato.fecha_inicio), 'dd/MM/yyyy')}
                                                    </div>
                                                    <div>
                                                        <strong>Fin:</strong> {contrato.fecha_fin ? format(new Date(contrato.fecha_fin), 'dd/MM/yyyy') : 'En curso'}
                                                    </div>
                                                </div>
                                                <div className="modelos-list">
                                                    <strong>Modelos:</strong>
                                                    <div className="modelos-grid">
                                                        {contrato.modelos.map(modelo => (
                                                            <div key={modelo.id} className="modelo-item">
                                                                <div className="modelo-info">
                                                                    <i className="fas fa-user me-2"></i>
                                                                    <div className="modelo-nombre">
                                                                        {modelo.nombres} {modelo.apellido_paterno} {modelo.apellido_materno}
                                                                    </div>
                                                                </div>
                                                                <div className="modelo-actions">
                                                                    <span className={`estado-modelo ${modelo.estado == 'inactivo' ? 'finalizado' : 'activo'}`}>
                                                                        {modelo.estado == 'inactivo' ? 'Finalizado' : 'Activo'}
                                                                    </span>
                                                                    {modelo.estado == 'activo' && (
                                                                        <button
                                                                            className="btn-finalizar-modelo"
                                                                            onClick={() => handleFinalizarModelo(
                                                                                contrato.id,
                                                                                modelo.contrato_modelo_id,
                                                                                `${modelo.nombres} ${modelo.apellido_paterno}`
                                                                            )}
                                                                            title="Finalizar participación de la modelo"
                                                                        >
                                                                            <i className="fas fa-check"></i>
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
            <div className="modal-backdrop fade show"></div>
            <ConfirmFinalizarModal
                show={confirmModal.show}
                onHide={() => setConfirmModal(prev => ({ ...prev, show: false }))}
                onConfirm={confirmModal.onConfirm}
                title={confirmModal.title}
                message={confirmModal.message}
                loading={confirmModal.loading}
            />
        </>
    );
}

export default VerContratosModal;