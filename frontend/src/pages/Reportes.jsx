import React, { useState, useEffect } from 'react';
import { getEstadisticas } from '../services/api';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import '../styles/Reportes.css';

// Registrar los componentes de Chart.js
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement
);

function Reportes() {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        cargarEstadisticas();
    }, []);

    const cargarEstadisticas = async () => {
        try {
            setLoading(true);
            const response = await getEstadisticas();
            if (response.success) {
                setData(response.data);
            }
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container">
                <i className="fas fa-exclamation-triangle"></i>
                <p>{error}</p>
            </div>
        );
    }

    if (!data) return null;

    const estadisticasGenerales = data.estadisticas_generales;
    const contratosPorMes = {
        labels: data.contratos_por_mes.map(item => {
            const [year, month] = item.mes.split('-');
            return `${month}/${year}`;
        }),
        datasets: [
            {
                label: 'Contratos por Mes',
                data: data.contratos_por_mes.map(item => item.total),
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1,
                fill: false
            }
        ]
    };

    const distribucionSexo = {
        labels: data.distribucion_sexo.map(item => item.sexo || 'No especificado'),
        datasets: [
            {
                data: data.distribucion_sexo.map(item => item.total),
                backgroundColor: [
                    'rgba(255, 99, 132, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(255, 206, 86, 0.8)'
                ]
            }
        ]
    };

    const modelosPopulares = {
        labels: data.modelos_populares.map(modelo => `${modelo.nombres} ${modelo.apellido_paterno}`),
        datasets: [
            {
                label: 'Número de Contratos',
                data: data.modelos_populares.map(modelo => modelo.total_contratos),
                backgroundColor: 'rgba(123, 86, 159, 0.8)'
            }
        ]
    };

    return (
        <div className="reportes-container">
            <h2 className="reportes-title">
                <i className="fas fa-chart-line me-2"></i>
                Dashboard de Reportes
            </h2>

            {/* Tarjetas de Estadísticas */}
            <div className="stats-cards">
                <div className="stat-card">
                    <div className="stat-icon">
                        <i className="fas fa-users"></i>
                    </div>
                    <div className="stat-content">
                        <h3>{estadisticasGenerales.total_modelos}</h3>
                        <p>Total Modelos</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon available">
                        <i className="fas fa-user-check"></i>
                    </div>
                    <div className="stat-content">
                        <h3>{estadisticasGenerales.modelos_disponibles}</h3>
                        <p>Modelos Disponibles</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon busy">
                        <i className="fas fa-user-clock"></i>
                    </div>
                    <div className="stat-content">
                        <h3>{estadisticasGenerales.modelos_ocupados}</h3>
                        <p>Modelos Ocupados</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">
                        <i className="fas fa-file-contract"></i>
                    </div>
                    <div className="stat-content">
                        <h3>{data.estadisticas_contratos.total_contratos}</h3>
                        <p>Total Contratos</p>
                    </div>
                </div>
            </div>

            {/* Gráficos */}
            <div className="charts-grid">
                {/* Gráfico de Línea - Contratos por Mes */}
                <div className="chart-container">
                    <h3>Contratos por Mes</h3>
                    <Line
                        data={contratosPorMes}
                        options={{
                            responsive: true,
                            plugins: {
                                legend: {
                                    position: 'top',
                                },
                                title: {
                                    display: false
                                }
                            }
                        }}
                    />
                </div>

                {/* Gráfico de Dona - Distribución por Sexo */}
                <div className="chart-container">
                    <h3>Distribución por Sexo</h3>
                    <Doughnut
                        data={distribucionSexo}
                        options={{
                            responsive: true,
                            plugins: {
                                legend: {
                                    position: 'top',
                                }
                            }
                        }}
                    />
                </div>

                {/* Gráfico de Barras - Modelos más Contratados */}
                <div className="chart-container">
                    <h3>Top 5 - Modelos más Contratados</h3>
                    <Bar
                        data={modelosPopulares}
                        options={{
                            responsive: true,
                            plugins: {
                                legend: {
                                    display: false
                                }
                            }
                        }}
                    />
                </div>
            </div>
        </div>
    );
}

export default Reportes;