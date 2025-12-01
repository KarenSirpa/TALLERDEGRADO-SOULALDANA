import React from 'react';

function ConfirmModal({ isOpen, title, message, onConfirm, onCancel }) {
    if (!isOpen) return null;

    return (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header bg-danger text-white">
                        <h5 className="modal-title">{title}</h5>
                        <button type="button" className="btn-close btn-close-white" onClick={onCancel}></button>
                    </div>
                    <div className="modal-body">
                        <div className="text-center mb-4">
                            <i className="fas fa-exclamation-triangle text-warning" style={{ fontSize: '3rem' }}></i>
                        </div>
                        <p className="text-center">{message}</p>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onCancel}>
                            <i className="fas fa-times me-2"></i>Cancelar
                        </button>
                        <button type="button" className="btn btn-danger" onClick={onConfirm}>
                            <i className="fas fa-trash-alt me-2"></i>Eliminar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ConfirmModal;