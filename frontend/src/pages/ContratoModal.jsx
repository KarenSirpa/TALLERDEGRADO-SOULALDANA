import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import Select from 'react-select';
import { getModelosDisponibles, createContrato } from '../services/api';
import '../styles/ContratoModal.css';

function ContratoModal({ show, onHide, cliente, onSubmit }) {
    const [formData, setFormData] = useState({
        fecha: format(new Date(), 'yyyy-MM-dd'),
        fecha_inicio: '',
        fecha_fin: '',
        modelos: []
    });
    const [modelosDisponibles, setModelosDisponibles] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (show) {
            cargarModelosDisponibles();
        }
    }, [show]);

    const cargarModelosDisponibles = async () => {
        try {
            const data = await getModelosDisponibles();
            if (data.success) {
                setModelosDisponibles(data.modelos.map(modelo => ({
                    value: modelo.id,
                    label: `${modelo.nombres} ${modelo.apellido_paterno} ${modelo.apellido_materno || ''}`
                })));
            }
        } catch (error) {
            console.error('Error al cargar modelos:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const contratoData = {
                ...formData,
                cliente_id: cliente.id,
                modelos: formData.modelos.map(m => m.value)
            };
            
            const data = await createContrato(contratoData);
            if (data.success) {
                onSubmit();
                onHide();
            }
        } catch (error) {
            console.error('Error al crear contrato:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleModelosChange = (selectedOptions) => {
        setFormData(prev => ({
            ...prev,
            modelos: selectedOptions || []
        }));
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
                                Nuevo Contrato para {cliente?.nombres} {cliente?.apellidos}
                            </h5>
                            <button type="button" className="btn-close" onClick={onHide}></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                <div className="form-group mb-3">
                                    <label className="form-label">
                                        Fecha del Contrato <span className="text-danger">*</span>
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="fas fa-calendar"></i>
                                        </span>
                                        <input
                                            type="date"
                                            className="form-control"
                                            name="fecha"
                                            value={formData.fecha}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group mb-3">
                                    <label className="form-label">
                                        Fecha de Inicio <span className="text-danger">*</span>
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="fas fa-calendar-plus"></i>
                                        </span>
                                        <input
                                            type="date"
                                            className="form-control"
                                            name="fecha_inicio"
                                            value={formData.fecha_inicio}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group mb-3">
                                    <label className="form-label">Fecha de Fin</label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <i className="fas fa-calendar-minus"></i>
                                        </span>
                                        <input
                                            type="date"
                                            className="form-control"
                                            name="fecha_fin"
                                            value={formData.fecha_fin}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="form-group mb-3">
                                    <label className="form-label">
                                        Seleccionar Modelos <span className="text-danger">*</span>
                                    </label>
                                    <Select
                                        isMulti
                                        name="modelos"
                                        options={modelosDisponibles}
                                        className="react-select-container"
                                        classNamePrefix="react-select"
                                        value={formData.modelos}
                                        onChange={handleModelosChange}
                                        placeholder="Seleccionar modelos..."
                                    />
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
                                    disabled={loading}
                                >
                                    <i className="fas fa-save"></i>
                                    {loading ? 'Guardando...' : 'Guardar Contrato'}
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

export default ContratoModal;