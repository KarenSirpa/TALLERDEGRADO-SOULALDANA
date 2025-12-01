import React from 'react';
import '../styles/ConfirmModal.css';

function ConfirmFinalizarModal({ show, onHide, onConfirm, title, message, loading }) {
    if (!show) return null;

    return (
        <>
            <div className="modal fade show" style={{ display: 'block' }}>
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">
                                <i className="fas fa-exclamation-triangle text-warning me-2"></i>
                                {title}
                            </h5>
                            <button 
                                type="button" 
                                className="btn-close" 
                                onClick={onHide}
                                disabled={loading}
                            ></button>
                        </div>
                        <div className="modal-body">
                            <p>{message}</p>
                        </div>
                        <div className="modal-footer">
                            <button 
                                className="btn-cancel" 
                                onClick={onHide}
                                disabled={loading}
                            >
                                <i className="fas fa-times"></i>
                                Cancelar
                            </button>
                            <button 
                                className="btn-confirm" 
                                onClick={onConfirm}
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                        Procesando...
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-check"></i>
                                        Confirmar
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="modal-backdrop fade show"></div>
        </>
    );
}

export default ConfirmFinalizarModal;