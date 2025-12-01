import { useState, useEffect } from 'react';
import '../styles/ClienteModal.css';

function ClienteModal({ show, onHide, cliente, onSubmit }) {
    const [formData, setFormData] = useState({
        nombres: '',
        apellidos: '',
        telefono: '',
        correo: '',
        direccion: '',
        empresa: ''
    });
    const [formErrors, setFormErrors] = useState({});

    useEffect(() => {
        if (cliente) {
            setFormData({
                nombres: cliente.nombres || '',
                apellidos: cliente.apellidos || '',
                telefono: cliente.telefono || '',
                correo: cliente.correo || '',
                direccion: cliente.direccion || '',
                empresa: cliente.empresa || ''
            });
        } else {
            setFormData({
                nombres: '',
                apellidos: '',
                telefono: '',
                correo: '',
                direccion: '',
                empresa: ''
            });
        }
        setFormErrors({});
    }, [cliente]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateForm = () => {
        const errors = {};
        if (!formData.nombres.trim()) {
            errors.nombres = 'El nombre es requerido';
        }
        if (!formData.apellidos.trim()) {
            errors.apellidos = 'Los apellidos son requeridos';
        }
        if (!formData.telefono.trim()) {
            errors.telefono = 'El teléfono es requerido';
        }
        if (formData.correo && !/\S+@\S+\.\S+/.test(formData.correo)) {
            errors.correo = 'El correo no es válido';
        }
        return errors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errors = validateForm();
        if (Object.keys(errors).length === 0) {
            if (cliente) {
                onSubmit(cliente.id, formData);
            } else {
                onSubmit(formData);
            }
        } else {
            setFormErrors(errors);
        }
    };

    if (!show) return null;

    return (
        <>
            <div className="modal fade show" 
                style={{ display: 'block' }}
                tabIndex="-1"
            >
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">
                                <i className={`fas ${cliente ? 'fa-user-edit' : 'fa-user-plus'} me-2`}></i>
                                {cliente ? 'Editar Cliente' : 'Nuevo Cliente'}
                            </h5>
                            <button
                                type="button"
                                className="btn-close"
                                onClick={onHide}
                            ></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label htmlFor="nombres" className="form-label">
                                        Nombres <span className="text-danger">*</span>
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="fas fa-user"></i>
                                        </span>
                                        <input
                                            type="text"
                                            className={`form-control ${formErrors.nombres ? 'is-invalid' : ''}`}
                                            id="nombres"
                                            name="nombres"
                                            value={formData.nombres}
                                            onChange={handleChange}
                                        />
                                        {formErrors.nombres && (
                                            <div className="invalid-feedback">{formErrors.nombres}</div>
                                        )}
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="apellidos" className="form-label">
                                        Apellidos <span className="text-danger">*</span>
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="fas fa-user"></i>
                                        </span>
                                        <input
                                            type="text"
                                            className={`form-control ${formErrors.apellidos ? 'is-invalid' : ''}`}
                                            id="apellidos"
                                            name="apellidos"
                                            value={formData.apellidos}
                                            onChange={handleChange}
                                        />
                                        {formErrors.apellidos && (
                                            <div className="invalid-feedback">{formErrors.apellidos}</div>
                                        )}
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="telefono" className="form-label">
                                        Teléfono <span className="text-danger">*</span>
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="fas fa-phone"></i>
                                        </span>
                                        <input
                                            type="tel"
                                            className={`form-control ${formErrors.telefono ? 'is-invalid' : ''}`}
                                            id="telefono"
                                            name="telefono"
                                            value={formData.telefono}
                                            onChange={handleChange}
                                        />
                                        {formErrors.telefono && (
                                            <div className="invalid-feedback">{formErrors.telefono}</div>
                                        )}
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="correo" className="form-label">Correo</label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="fas fa-envelope"></i>
                                        </span>
                                        <input
                                            type="email"
                                            className={`form-control ${formErrors.correo ? 'is-invalid' : ''}`}
                                            id="correo"
                                            name="correo"
                                            value={formData.correo}
                                            onChange={handleChange}
                                        />
                                        {formErrors.correo && (
                                            <div className="invalid-feedback">{formErrors.correo}</div>
                                        )}
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="direccion" className="form-label">Dirección</label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="fas fa-map-marker-alt"></i>
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="direccion"
                                            name="direccion"
                                            value={formData.direccion}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="empresa" className="form-label">Empresa</label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="fas fa-building"></i>
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="empresa"
                                            name="empresa"
                                            value={formData.empresa}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn-cancel"
                                    onClick={onHide}
                                >
                                    <i className="fas fa-times"></i>
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    className="btn-submit"
                                >
                                    <i className={`fas ${cliente ? 'fa-save' : 'fa-plus'}`}></i>
                                    {cliente ? 'Actualizar' : 'Crear'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <div className="modal-backdrop fade show"></div>
        </>
    );
}

export default ClienteModal;