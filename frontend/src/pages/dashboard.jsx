import { useState, useEffect } from 'react';
import { deleteModel, getModels } from '../services/api';
import AnthropometricForm from './AnthropometricForm';
import ConfirmModal from '../components/ConfirmModal';
import ExperienceForm from './ExperienceForm';
import GalleryModal from './GalleryModal';
import ModelCard from './ModelCard';
import ModelForm from './ModelFormNew';
import '../styles/dashboardSimple.css';

function Dashboard() {
  const [models, setModels] = useState([]);
  const [loadingModels, setLoadingModels] = useState(false);
  const [errorModels, setErrorModels] = useState(null);
  
  // Estados para filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('all');
  const [filterSexo, setFilterSexo] = useState('all');
  
  // Estados para el modal de galería
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [currentGalleryPhotos, setCurrentGalleryPhotos] = useState([]);
  const [currentModelInGalleryId, setCurrentModelInGalleryId] = useState(null);

  // Estados para registro y edición
  const [activeTab, setActiveTab] = useState('view');
  const [selectedModelId, setSelectedModelId] = useState(null);

  const handleModelCreated = (modelId) => {
    setSelectedModelId(modelId);
    fetchModels();
  };

  const handleDataSaved = () => {
    fetchModels();
  };

  const fetchModels = async () => {
    setLoadingModels(true);
    setErrorModels(null);
    try {
      const data = await getModels();
      setModels(data);
    } catch (err) {
      setErrorModels(err.message);
      console.error("Error fetching models:", err);
    } finally {
      setLoadingModels(false);
    }
  };

  useEffect(() => {
    fetchModels();
  }, []);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modelToDelete, setModelToDelete] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteClick = (model) => {
    setModelToDelete(model);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!modelToDelete) return;
    
    setIsDeleting(true);
    try {
      await deleteModel(modelToDelete.id);
      setSuccessMessage(`${modelToDelete.nombres} ${modelToDelete.apellido_paterno} fue eliminado correctamente`);
      setTimeout(() => setSuccessMessage(''), 3000); // El mensaje desaparecerá después de 3 segundos
      fetchModels();
    } catch (err) {
      setErrorModels(err.message);
      console.error("Error deleting model:", err);
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
      setModelToDelete(null);
    }
  };

  const handleViewGallery = (modelId, photos) => {
    setCurrentModelInGalleryId(modelId);
    setCurrentGalleryPhotos(photos);
    setShowGalleryModal(true);
  };

  const handleCloseGallery = () => {
    setShowGalleryModal(false);
    setCurrentGalleryPhotos([]);
    setCurrentModelInGalleryId(null);
  };

  const handleSetProfileImage = async (modelId, newRelativeImageUrl) => {
    try {
      const response = await fetch(`http://localhost:3001/api/modelos/${modelId}/set-profile-image`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ newImageUrl: newRelativeImageUrl }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      await fetchModels();
      handleCloseGallery();
      alert('¡Imagen de perfil actualizada exitosamente!');
    } catch (error) {
      console.error("Error al actualizar la imagen de perfil:", error);
      alert(`Error al establecer la imagen de perfil: ${error.message}`);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        {/* Header del dashboard */}
        <div className="dashboard-header text-center">
          <h2 className="gradient-title">Lista de Modelos Registradas</h2>
        </div>

        {/* Contenido principal */}
        <div className="main-content">
          {activeTab === 'view' ? (
            <>
              {/* Filtros */}
              <div className="filters-section">
                <div className="search-box">
                  <i className="fas fa-search"></i>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Buscar modelo..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="filters-group">
                  <select
                    className="form-select"
                    value={filterSexo}
                    onChange={(e) => setFilterSexo(e.target.value)}
                  >
                    <option value="all">Todos los sexos</option>
                    <option value="Masculino">Masculino</option>
                    <option value="Femenino">Femenino</option>
                  </select>
                  <select
                    className="form-select"
                    value={filterEstado}
                    onChange={(e) => setFilterEstado(e.target.value)}
                  >
                    <option value="all">Todos los estados</option>
                    <option value="Disponible">Disponible</option>
                    <option value="Ocupado">Ocupado</option>
                  </select>
                </div>
              </div>

              {/* Grid de modelos */}
              <div className="models-section">
                {loadingModels ? (
                  <div className="loading-state">
                    <i className="fas fa-spinner fa-spin"></i>
                    <p>Cargando modelos...</p>
                  </div>
                ) : errorModels ? (
                  <div className="error-state">
                    <i className="fas fa-exclamation-triangle"></i>
                    <p>{errorModels}</p>
                  </div>
                ) : models.length === 0 ? (
                  <div className="empty-state">
                    <i className="fas fa-users-slash"></i>
                    <p>No hay modelos registrados</p>
                  </div>
                ) : (
                  <div className="models-grid">
                    {models
                      .filter(model => {
                        const matchesSearch = searchTerm === '' || 
                          ((model.nombres?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                           (model.apellido_paterno?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                           (model.apellido_materno?.toLowerCase() || '').includes(searchTerm.toLowerCase()));
                        const matchesEstado = filterEstado === 'all' || model.estado === filterEstado;
                        const matchesSexo = filterSexo === 'all' || model.sexo === filterSexo;
                        return matchesSearch && matchesEstado && matchesSexo;
                      })
                      .map(model => (
                        <ModelCard
                          key={model._id}
                          model={model}
                          onDeleteModel={handleDeleteClick}
                          onViewGallery={handleViewGallery}
                        />
                      ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="register-section">
              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <ModelForm onModelCreated={handleModelCreated} />
                </div>
              </div>

              {selectedModelId && (
                <>
                  <div className="card shadow-sm mb-4">
                    <div className="card-body">
                      <AnthropometricForm 
                        modelId={selectedModelId} 
                        onDataSaved={handleDataSaved} 
                      />
                    </div>
                  </div>

                  <div className="card shadow-sm mb-4">
                    <div className="card-body">
                      <ExperienceForm 
                        modelId={selectedModelId} 
                        onDataSaved={handleDataSaved} 
                      />
                    </div>
                  </div>

                  <div className="alert alert-info text-center">
                    <p className="mb-0">
                      ID del modelo: <strong>{selectedModelId}</strong>
                      <br />Puedes continuar añadiendo datos o volver a la lista de modelos.
                    </p>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {showGalleryModal && (
        <GalleryModal
          photos={currentGalleryPhotos}
          modelId={currentModelInGalleryId}
          onClose={handleCloseGallery}
          onSetProfileImage={handleSetProfileImage}
        />
      )}

      {successMessage && (
        <div className="alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-4" role="alert" style={{ zIndex: 1050 }}>
          <i className="fas fa-check-circle me-2"></i>
          {successMessage}
          <button type="button" className="btn-close" onClick={() => setSuccessMessage('')}></button>
        </div>
      )}

      <ConfirmModal
        isOpen={showDeleteModal}
        title="Eliminar Modelo"
        message={
          <>
            {modelToDelete && (
              <>
                <p>{`¿Estás seguro que deseas eliminar a ${modelToDelete.nombres} ${modelToDelete.apellido_paterno} ${modelToDelete.apellido_materno}? Esta acción es irreversible.`}</p>
                {isDeleting && (
                  <div className="text-center mt-3">
                    <div className="spinner-border text-danger" role="status">
                      <span className="visually-hidden">Eliminando...</span>
                    </div>
                    <p className="mt-2">Eliminando modelo...</p>
                  </div>
                )}
              </>
            )}
          </>
        }
        onConfirm={handleConfirmDelete}
        onCancel={() => !isDeleting && setShowDeleteModal(false)}
      />
    </div>
  );
}

export default Dashboard;