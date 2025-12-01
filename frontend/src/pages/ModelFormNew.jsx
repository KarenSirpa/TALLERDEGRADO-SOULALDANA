import { useState } from 'react';
import axios from 'axios';
import '../styles/modelForm.css';
import '../styles/photoUpload.css';

function ModelForm() {
  const [formData, setFormData] = useState({
    // Datos personales
    apellido_paterno: '',
    apellido_materno: '',
    nombres: '',
    fecha_nacimiento: '',
    sexo: '',
    
    // Datos de contacto
    celular: '',
    email_contacto: '',
    
    // Datos antropométricos
    cintura: '',
    cadera: '',
    busto: '',
    talla_camisa: '',
    talla_general: '',
    talla_zapato: '',
    color_ojos: '',
    tatuajes_marcas: '',
    altura: '',
    peso: '',
    
    // Experiencias
    experiencias: [{ titulo: '', descripcion: '', fecha_evento: '' }],
    
    // Redes sociales
    redes_sociales: [{ tipo_red: '', url: '' }]
  });

  const [fotos, setFotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [experienciaErrors, setExperienciaErrors] = useState({});
  const [redSocialErrors, setRedSocialErrors] = useState({});
  const [fotosError, setFotosError] = useState('');

  const handleExperienciaChange = (index, field, value) => {
    const newExperiencias = [...formData.experiencias];
    newExperiencias[index] = { ...newExperiencias[index], [field]: value };
    setFormData({ ...formData, experiencias: newExperiencias });
  };

  const handleRedSocialChange = (index, field, value) => {
    const newRedes = [...formData.redes_sociales];
    newRedes[index] = { ...newRedes[index], [field]: value };
    setFormData({ ...formData, redes_sociales: newRedes });
  };

  const addExperiencia = () => {
    setFormData({
      ...formData,
      experiencias: [...formData.experiencias, { titulo: '', descripcion: '', fecha_evento: '' }]
    });
  };

  const removeExperiencia = (index) => {
    const newExperiencias = formData.experiencias.filter((_, i) => i !== index);
    setFormData({ ...formData, experiencias: newExperiencias });
  };

  const addRedSocial = () => {
    setFormData({
      ...formData,
      redes_sociales: [...formData.redes_sociales, { tipo_red: '', url: '' }]
    });
  };

  const removeRedSocial = (index) => {
    const newRedes = formData.redes_sociales.filter((_, i) => i !== index);
    setFormData({ ...formData, redes_sociales: newRedes });
  };

  const [fotoError, setFotoError] = useState('');

  const handleFotosChange = (e) => {
    const newFiles = Array.from(e.target.files);
    const maxSize = 4 * 1024 * 1024; // 4MB
    const invalidFiles = newFiles.filter(file => file.size > maxSize);
    
    if (invalidFiles.length > 0) {
      setFotoError(`Las siguientes fotos exceden el límite de 4MB: ${invalidFiles.map(f => f.name).join(', ')}`);
      return;
    }
    
    // Filtrar archivos duplicados por nombre
    const validNewFiles = newFiles.filter(newFile => {
      return !fotos.some(existingFile => existingFile.name === newFile.name);
    });

    setFotoError('');
    setFotos(prevFotos => [...prevFotos, ...validNewFiles]);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Validar campos de nombres para máximo 20 caracteres
    if (['apellido_paterno', 'apellido_materno', 'nombres', 'talla_zapato'].includes(name)) {
      // Limitar a 20 caracteres - nunca permitir más
      const truncatedValue = value.slice(0, 20);
      
      // Mostrar error en tiempo real cuando llega a 20 caracteres
      if (truncatedValue.length === 20) {
        const newErrors = { ...fieldErrors };
        newErrors[name] = 'Máximo 20 caracteres permitidos';
        setFieldErrors(newErrors);
      } else if (truncatedValue.length < 20 && fieldErrors[name] === 'Máximo 20 caracteres permitidos') {
        // Limpiar el error si baja de 20
        const newErrors = { ...fieldErrors };
        delete newErrors[name];
        setFieldErrors(newErrors);
      }
      
      setFormData({ ...formData, [name]: truncatedValue });
      return;
    }
    
    setFormData({ ...formData, [name]: value });
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    validateField(name, value);
  };

  const validateRedSocialBlur = (index) => {
    const newErrors = { ...redSocialErrors };
    const red = formData.redes_sociales[index];
    
    // Solo marcar como error si AMBOS campos están vacíos
    if (red.tipo_red === '' && red.url === '') {
      newErrors[index] = true;
    } else if (red.url !== '' && !isValidURL(red.url)) {
      // Si hay URL pero no es válida
      newErrors[index] = 'invalid_url';
    } else {
      delete newErrors[index];
    }
    setRedSocialErrors(newErrors);
  };

  const isValidURL = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const validateExperienciaBlur = (index) => {
    const newErrors = { ...experienciaErrors };
    const exp = formData.experiencias[index];
    
    // Solo marcar como error si TODOS los campos están vacíos
    if (exp.titulo === '' && exp.descripcion === '' && exp.fecha_evento === '') {
      newErrors[index] = true;
    } else {
      delete newErrors[index];
    }
    setExperienciaErrors(newErrors);
  };

  const validateField = (name, value) => {
    const newErrors = { ...fieldErrors };

    // Validar campos de nombre con máximo 20 caracteres
    if (['apellido_paterno', 'apellido_materno', 'nombres'].includes(name)) {
      if (value.length > 20) {
        newErrors[name] = 'Máximo 20 caracteres permitidos';
      } else if (value.trim() === '') {
        newErrors[name] = 'Este campo es requerido';
      } else {
        delete newErrors[name];
      }
    }

    // Validar celular
    if (name === 'celular') {
      if (value.trim() === '') {
        newErrors[name] = 'Este campo es requerido';
      } else if (!/^\d{7,}$/.test(value.replace(/\D/g, ''))) {
        newErrors[name] = 'Celular debe tener al menos 7 dígitos';
      } else {
        delete newErrors[name];
      }
    }

    // Validar email
    if (name === 'email_contacto') {
      if (value.trim() === '') {
        newErrors[name] = 'Este campo es requerido';
      } else if (!/^\S+@\S+\.\S+$/.test(value)) {
        newErrors[name] = 'Email inválido';
      } else {
        delete newErrors[name];
      }
    }

    // Validar campos numéricos
    if (['cintura', 'cadera', 'busto', 'altura', 'peso'].includes(name)) {
      if (value === '' || value === '0') {
        newErrors[name] = 'Este campo es requerido';
      } else if (parseFloat(value) <= 0) {
        newErrors[name] = 'Debe ser un valor positivo';
      } else {
        delete newErrors[name];
      }
    }

    // Validar selectores
    if (['sexo', 'talla_camisa', 'talla_general'].includes(name)) {
      if (value === '') {
        newErrors[name] = 'Este campo es requerido';
      } else {
        delete newErrors[name];
      }
    }

    // Validar fecha
    if (name === 'fecha_nacimiento') {
      if (value === '') {
        newErrors[name] = 'Este campo es requerido';
      } else {
        delete newErrors[name];
      }
    }

    // Validar talla de zapato
    if (name === 'talla_zapato') {
      if (value.trim() === '') {
        newErrors[name] = 'Este campo es requerido';
      } else {
        delete newErrors[name];
      }
    }

    // Validar color de ojos
    if (name === 'color_ojos') {
      if (value.trim() === '') {
        newErrors[name] = 'Este campo es requerido';
      } else {
        delete newErrors[name];
      }
    }

    // Validar tatuajes o marcas
    if (name === 'tatuajes_marcas') {
      if (value.trim() === '') {
        newErrors[name] = 'Este campo es requerido';
      } else {
        delete newErrors[name];
      }
    }

    setFieldErrors(newErrors);
  };

  const validateAllFields = () => {
    const newErrors = {};

    // Validar campos de nombre
    ['apellido_paterno', 'apellido_materno', 'nombres'].forEach(field => {
      if (formData[field].trim() === '') {
        newErrors[field] = 'Este campo es requerido';
      } else if (formData[field].length > 20) {
        newErrors[field] = 'Máximo 20 caracteres permitidos';
      }
    });

    // Validar fecha de nacimiento
    if (formData.fecha_nacimiento === '') {
      newErrors['fecha_nacimiento'] = 'Este campo es requerido';
    }

    // Validar sexo
    if (formData.sexo === '') {
      newErrors['sexo'] = 'Este campo es requerido';
    }

    // Validar celular
    if (formData.celular.trim() === '') {
      newErrors['celular'] = 'Este campo es requerido';
    } else if (!/^\d{7,}$/.test(formData.celular.replace(/\D/g, ''))) {
      newErrors['celular'] = 'Celular debe tener al menos 7 dígitos';
    }

    // Validar email
    if (formData.email_contacto.trim() === '') {
      newErrors['email_contacto'] = 'Este campo es requerido';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email_contacto)) {
      newErrors['email_contacto'] = 'Email inválido';
    }

    // Validar campos numéricos antropométricos
    ['cintura', 'cadera', 'busto', 'altura', 'peso'].forEach(field => {
      if (formData[field] === '' || formData[field] === '0') {
        newErrors[field] = 'Este campo es requerido';
      } else if (parseFloat(formData[field]) <= 0) {
        newErrors[field] = 'Debe ser un valor positivo';
      }
    });

    // Validar talla de camisa
    if (formData.talla_camisa === '') {
      newErrors['talla_camisa'] = 'Este campo es requerido';
    }

    // Validar talla general
    if (formData.talla_general === '') {
      newErrors['talla_general'] = 'Este campo es requerido';
    }

    // Validar talla de zapato
    if (formData.talla_zapato.trim() === '') {
      newErrors['talla_zapato'] = 'Este campo es requerido';
    }

    // Validar color de ojos
    if (formData.color_ojos.trim() === '') {
      newErrors['color_ojos'] = 'Este campo es requerido';
    }

    // Validar tatuajes o marcas
    if (formData.tatuajes_marcas.trim() === '') {
      newErrors['tatuajes_marcas'] = 'Este campo es requerido';
    }

    // Validar redes sociales (al menos una debe estar completa y válida)
    let redesInvalidas = {};
    const redesValidas = formData.redes_sociales.some((red, index) => {
      if (!red.tipo_red || !red.url) {
        redesInvalidas[index] = true;
        return false;
      }
      if (!isValidURL(red.url)) {
        redesInvalidas[index] = 'invalid_url';
        return false;
      }
      return true;
    });
    
    if (!redesValidas) {
      setRedSocialErrors(redesInvalidas);
      newErrors['redes_sociales'] = 'Debe agregar al menos una red social completa y válida';
    } else {
      setRedSocialErrors({});
    }

    // Validar experiencias (al menos una debe estar completa)
    let experienciasInvalidas = {};
    const experienciasValidas = formData.experiencias.some((exp, index) => {
      if (!exp.titulo || !exp.descripcion || !exp.fecha_evento) {
        experienciasInvalidas[index] = true;
        return false;
      }
      return true;
    });
    
    if (!experienciasValidas) {
      setExperienciaErrors(experienciasInvalidas);
      newErrors['experiencias'] = 'Debe agregar al menos una experiencia completa';
    } else {
      setExperienciaErrors({});
    }

    // Validar que haya al menos una foto
    if (fotos.length === 0) {
      setFotosError('Debe agregar al menos una foto');
      newErrors['fotos'] = 'Debe agregar al menos una foto';
    } else {
      setFotosError('');
    }

    setFieldErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    // Validar todos los campos antes de enviar
    if (!validateAllFields()) {
      setLoading(false);
      setError('Por favor, completa todos los campos requeridos correctamente');
      return;
    }
    
    try {
      const formDataToSend = new FormData();

      // Datos personales
      formDataToSend.append('nombre_completo', `${formData.nombres} ${formData.apellido_paterno} ${formData.apellido_materno}`.trim());
      formDataToSend.append('fecha_nacimiento', formData.fecha_nacimiento);
      formDataToSend.append('genero', formData.sexo);
      formDataToSend.append('celular', formData.celular);
      formDataToSend.append('email_contacto', formData.email_contacto);
      formDataToSend.append('redes_sociales', JSON.stringify(formData.redes_sociales));

      // Datos antropométricos
      formDataToSend.append('altura', formData.altura);
      formDataToSend.append('peso', formData.peso);
      formDataToSend.append('medida_busto', formData.busto);
      formDataToSend.append('medida_cintura', formData.cintura);
      formDataToSend.append('medida_cadera', formData.cadera);
      formDataToSend.append('medida_calzado', formData.talla_zapato);
      formDataToSend.append('color_ojos', formData.color_ojos);
      formDataToSend.append('color_cabello', ''); // Agregar al formulario si es necesario
      formDataToSend.append('talla_camisa', formData.talla_camisa);
      formDataToSend.append('tipo_cuerpo', formData.talla_general);
      formDataToSend.append('tatuajes_marcas', formData.tatuajes_marcas);

      // Experiencias
      formDataToSend.append('experiencias', JSON.stringify(formData.experiencias));

      // Fotos
      if (fotos.length > 0) {
        fotos.forEach(foto => {
          formDataToSend.append('fotos', foto);
        });
      }

      const response = await axios.post('http://localhost:3001/api/modelos', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setSuccess(true);
      setFormData({
        apellido_paterno: '',
        apellido_materno: '',
        nombres: '',
        fecha_nacimiento: '',
        sexo: '',
        celular: '',
        email_contacto: '',
        cintura: '',
        cadera: '',
        busto: '',
        talla_camisa: '',
        talla_general: '',
        talla_zapato: '',
        color_ojos: '',
        tatuajes_marcas: '',
        altura: '',
        peso: '',
        experiencias: [{ titulo: '', descripcion: '', fecha_evento: '' }],
        redes_sociales: [{ tipo_red: '', url: '' }]
      });
      setFotos([]);
      
    } catch (error) {
      setError(error.response?.data?.message || 'Error al registrar el modelo');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="model-form-container">
      <form onSubmit={handleSubmit}>
        {/* Datos Personales */}
        <div className="form-section">
          <div className="section-header">
            <h2>Datos Personales</h2>
          </div>
          <div className="section-content">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Apellido Paterno *</label>
                <input
                  type="text"
                  name="apellido_paterno"
                  className={`form-control ${fieldErrors.apellido_paterno ? 'is-invalid' : ''}`}
                  value={formData.apellido_paterno}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  maxLength="20"
                  required
                />
                {fieldErrors.apellido_paterno && (
                  <div className="invalid-feedback">{fieldErrors.apellido_paterno}</div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Apellido Materno *</label>
                <input
                  type="text"
                  name="apellido_materno"
                  className={`form-control ${fieldErrors.apellido_materno ? 'is-invalid' : ''}`}
                  value={formData.apellido_materno}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  maxLength="20"
                  required
                />
                {fieldErrors.apellido_materno && (
                  <div className="invalid-feedback">{fieldErrors.apellido_materno}</div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Nombres *</label>
                <input
                  type="text"
                  name="nombres"
                  className={`form-control ${fieldErrors.nombres ? 'is-invalid' : ''}`}
                  value={formData.nombres}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  maxLength="20"
                  required
                />
                {fieldErrors.nombres && (
                  <div className="invalid-feedback">{fieldErrors.nombres}</div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Fecha de Nacimiento *</label>
                <input
                  type="date"
                  name="fecha_nacimiento"
                  className={`form-control ${fieldErrors.fecha_nacimiento ? 'is-invalid' : ''}`}
                  value={formData.fecha_nacimiento}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {fieldErrors.fecha_nacimiento && (
                  <div className="invalid-feedback">{fieldErrors.fecha_nacimiento}</div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Sexo *</label>
                <select
                  name="sexo"
                  className={`form-control ${fieldErrors.sexo ? 'is-invalid' : ''}`}
                  value={formData.sexo}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                >
                  <option value="">Seleccionar...</option>
                  <option value="Masculino">Masculino</option>
                  <option value="Femenino">Femenino</option>
                </select>
                {fieldErrors.sexo && (
                  <div className="invalid-feedback">{fieldErrors.sexo}</div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Datos de Contacto */}
        <div className="form-section">
          <div className="section-header">
            <h2>Datos de Contacto</h2>
          </div>
          <div className="section-content">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Celular *</label>
                <input
                  type="tel"
                  name="celular"
                  className={`form-control ${fieldErrors.celular ? 'is-invalid' : ''}`}
                  value={formData.celular}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {fieldErrors.celular && (
                  <div className="invalid-feedback">{fieldErrors.celular}</div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Email de Contacto *</label>
                <input
                  type="email"
                  name="email_contacto"
                  className={`form-control ${fieldErrors.email_contacto ? 'is-invalid' : ''}`}
                  value={formData.email_contacto}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {fieldErrors.email_contacto && (
                  <div className="invalid-feedback">{fieldErrors.email_contacto}</div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Datos Antropométricos */}
        <div className="form-section">
          <div className="section-header">
            <h2>Datos Antropométricos</h2>
          </div>
          <div className="section-content">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Cintura (cm) *</label>
                <input
                  type="number"
                  step="0.1"
                  name="cintura"
                  className={`form-control ${fieldErrors.cintura ? 'is-invalid' : ''}`}
                  value={formData.cintura}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {fieldErrors.cintura && (
                  <div className="invalid-feedback">{fieldErrors.cintura}</div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Cadera (cm) *</label>
                <input
                  type="number"
                  step="0.1"
                  name="cadera"
                  className={`form-control ${fieldErrors.cadera ? 'is-invalid' : ''}`}
                  value={formData.cadera}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {fieldErrors.cadera && (
                  <div className="invalid-feedback">{fieldErrors.cadera}</div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Busto (cm) *</label>
                <input
                  type="number"
                  step="0.1"
                  name="busto"
                  className={`form-control ${fieldErrors.busto ? 'is-invalid' : ''}`}
                  value={formData.busto}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {fieldErrors.busto && (
                  <div className="invalid-feedback">{fieldErrors.busto}</div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Talla de Camisa *</label>
                <select
                  name="talla_camisa"
                  className={`form-control ${fieldErrors.talla_camisa ? 'is-invalid' : ''}`}
                  value={formData.talla_camisa}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                >
                  <option value="">Seleccionar...</option>
                  <option value="XS">XS</option>
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                </select>
                {fieldErrors.talla_camisa && (
                  <div className="invalid-feedback">{fieldErrors.talla_camisa}</div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Talla General *</label>
                <select
                  name="talla_general"
                  className={`form-control ${fieldErrors.talla_general ? 'is-invalid' : ''}`}
                  value={formData.talla_general}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                >
                  <option value="">Seleccionar...</option>
                  <option value="XS">XS</option>
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                </select>
                {fieldErrors.talla_general && (
                  <div className="invalid-feedback">{fieldErrors.talla_general}</div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Talla de Zapato *</label>
                <input
                  type="text"
                  name="talla_zapato"
                  className={`form-control ${fieldErrors.talla_zapato ? 'is-invalid' : ''}`}
                  value={formData.talla_zapato}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  maxLength="20"
                  required
                />
                {fieldErrors.talla_zapato && (
                  <div className="invalid-feedback">{fieldErrors.talla_zapato}</div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Color de Ojos *</label>
                <select
                  name="color_ojos"
                  className={`form-control ${fieldErrors.color_ojos ? 'is-invalid' : ''}`}
                  value={formData.color_ojos}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                >
                  <option value="">Seleccionar...</option>
                  <option value="Café">Café</option>
                  <option value="Azul">Azul</option>
                  <option value="Verde">Verde</option>
                </select>
                {fieldErrors.color_ojos && (
                  <div className="invalid-feedback">{fieldErrors.color_ojos}</div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Altura (m) *</label>
                <input
                  type="number"
                  step="0.01"
                  name="altura"
                  className={`form-control ${fieldErrors.altura ? 'is-invalid' : ''}`}
                  value={formData.altura}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {fieldErrors.altura && (
                  <div className="invalid-feedback">{fieldErrors.altura}</div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Peso (kg) *</label>
                <input
                  type="number"
                  step="0.1"
                  name="peso"
                  className={`form-control ${fieldErrors.peso ? 'is-invalid' : ''}`}
                  value={formData.peso}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {fieldErrors.peso && (
                  <div className="invalid-feedback">{fieldErrors.peso}</div>
                )}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Tatuajes o Marcas Distintivas *</label>
              <textarea
                name="tatuajes_marcas"
                className={`form-control ${fieldErrors.tatuajes_marcas ? 'is-invalid' : ''}`}
                value={formData.tatuajes_marcas}
                onChange={handleChange}
                onBlur={handleBlur}
                rows="3"
                required
              />
              {fieldErrors.tatuajes_marcas && (
                <div className="invalid-feedback">{fieldErrors.tatuajes_marcas}</div>
              )}
            </div>
          </div>
        </div>

        {/* Redes Sociales */}
        <div className="form-section">
          <div className="section-header">
            <h2>Redes Sociales *</h2>
          </div>
          <div className="section-content">
            {formData.redes_sociales.map((red, index) => (
              <div key={index} className={`social-media-entry ${redSocialErrors[index] ? 'has-error' : ''}`}>
                <div className="social-media-group">
                  <select
                    className={`form-control ${redSocialErrors[index] ? 'is-invalid' : ''}`}
                    value={red.tipo_red}
                    onChange={(e) => handleRedSocialChange(index, 'tipo_red', e.target.value)}
                    onBlur={() => validateRedSocialBlur(index)}
                    required
                  >
                    <option value="">Seleccionar red social...</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Twitter">Twitter</option>
                    <option value="YouTube">YouTube</option>
                  </select>
                  {redSocialErrors[index] && !red.tipo_red && (
                    <div className="invalid-feedback" style={{display: 'block'}}>Red social requerida</div>
                  )}
                </div>
                <div className="social-media-group">
                  <input
                    type="text"
                    className={`form-control ${redSocialErrors[index] && (!red.url || redSocialErrors[index] === 'invalid_url') ? 'is-invalid' : ''}`}
                    placeholder="URL del perfil (ej: https://instagram.com/usuario)"
                    value={red.url}
                    onChange={(e) => handleRedSocialChange(index, 'url', e.target.value)}
                    onBlur={() => validateRedSocialBlur(index)}
                    required
                  />
                  {redSocialErrors[index] === 'invalid_url' && (
                    <div className="invalid-feedback" style={{display: 'block'}}>URL inválida. Debe comenzar con http:// o https://</div>
                  )}
                  {redSocialErrors[index] === true && !red.url && (
                    <div className="invalid-feedback" style={{display: 'block'}}>URL requerida</div>
                  )}
                </div>
                <button
                  type="button"
                  className="btn-remove"
                  onClick={() => removeRedSocial(index)}
                >
                  <i className="fas fa-times-circle"></i>
                  Eliminar
                </button>
              </div>
            ))}
            <div className="buttons-container">
              <button type="button" className="btn-add" onClick={addRedSocial}>
                <i className="fas fa-plus-circle"></i>
                Agregar Red Social
              </button>
            </div>
          </div>
        </div>

        {/* Experiencia */}
        <div className="form-section">
          <div className="section-header">
            <h2>Experiencia *</h2>
          </div>
          <div className="section-content">
            {formData.experiencias.map((exp, index) => (
              <div key={index} className={`experience-entry ${experienciaErrors[index] ? 'has-error' : ''}`}>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Título *</label>
                    <input
                      type="text"
                      className={`form-control ${experienciaErrors[index] && !exp.titulo ? 'is-invalid' : ''}`}
                      value={exp.titulo}
                      onChange={(e) => handleExperienciaChange(index, 'titulo', e.target.value)}
                      onBlur={() => validateExperienciaBlur(index)}
                      required
                    />
                    {experienciaErrors[index] && !exp.titulo && (
                      <div className="invalid-feedback" style={{display: 'block'}}>Título requerido</div>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Fecha *</label>
                    <input
                      type="date"
                      className={`form-control ${experienciaErrors[index] && !exp.fecha_evento ? 'is-invalid' : ''}`}
                      value={exp.fecha_evento}
                      onChange={(e) => handleExperienciaChange(index, 'fecha_evento', e.target.value)}
                      onBlur={() => validateExperienciaBlur(index)}
                      required
                    />
                    {experienciaErrors[index] && !exp.fecha_evento && (
                      <div className="invalid-feedback" style={{display: 'block'}}>Fecha requerida</div>
                    )}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Descripción *</label>
                  <textarea
                    className={`form-control ${experienciaErrors[index] && !exp.descripcion ? 'is-invalid' : ''}`}
                    value={exp.descripcion}
                    onChange={(e) => handleExperienciaChange(index, 'descripcion', e.target.value)}
                    onBlur={() => validateExperienciaBlur(index)}
                    rows="2"
                    required
                  />
                  {experienciaErrors[index] && !exp.descripcion && (
                    <div className="invalid-feedback" style={{display: 'block'}}>Descripción requerida</div>
                  )}
                </div>
                <div className="buttons-container">
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeExperiencia(index)}
                  >
                    <i className="fas fa-trash-alt"></i>
                    Eliminar Experiencia
                  </button>
                </div>
              </div>
            ))}
            <div className="buttons-container">
              <button type="button" className="btn-add" onClick={addExperiencia}>
                <i className="fas fa-plus-circle"></i>
                Agregar Experiencia
              </button>
            </div>
          </div>
        </div>

        {/* Fotos */}
        <div className="form-section">
          <div className="section-header">
            <h2>Fotos del Book *</h2>
          </div>
          <div className="section-content">
            {fieldErrors.fotos && (
              <div className="alert alert-danger mb-3">
                <i className="fas fa-exclamation-circle me-2"></i>
                {fieldErrors.fotos}
              </div>
            )}
            <div className={`upload-area ${fieldErrors.fotos ? 'has-error' : ''}`}>
              <input
                type="file"
                className={`form-control ${fieldErrors.fotos ? 'is-invalid' : ''}`}
                multiple
                accept="image/*"
                onChange={handleFotosChange}
                id="foto-input"
              />
              <div className="upload-info">
                <i className="fas fa-cloud-upload-alt"></i>
                <p>Arrastra las fotos aquí o haz clic para seleccionar</p>
                <p className="text-primary">
                  <i className="fas fa-plus-circle me-1"></i>
                  Puedes seleccionar múltiples fotos a la vez
                </p>
                <small>Máximo 4MB por foto. Formatos: JPG, PNG</small>
                {fotos.length > 0 && (
                  <div className="mt-2 text-success">
                    <i className="fas fa-images me-1"></i>
                    {fotos.length} {fotos.length === 1 ? 'foto seleccionada' : 'fotos seleccionadas'}
                  </div>
                )}
              </div>
            </div>
            {fotoError && (
              <div className="alert alert-danger mt-2">
                <i className="fas fa-exclamation-circle me-2"></i>
                {fotoError}
              </div>
            )}
            {fotos.length > 0 && (
              <div className="photos-grid">
                {fotos.map((foto, index) => (
                  <div key={index} className="photo-item">
                    <div className="photo-preview-container">
                      <img 
                        src={URL.createObjectURL(foto)} 
                        alt={`Preview ${index + 1}`}
                        className="photo-preview-image"
                      />
                      <button
                        type="button"
                        className="remove-photo-btn"
                        onClick={() => {
                          const newFotos = fotos.filter((_, i) => i !== index);
                          setFotos(newFotos);
                        }}
                        title="Eliminar foto"
                      >
                        <i className="fas fa-times"></i>
                      </button>
                      <div className="photo-info-overlay">
                        <div className="d-flex justify-content-between align-items-center">
                          <span>{foto.name}</span>
                          <span>{(foto.size / (1024 * 1024)).toFixed(1)} MB</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mensajes y Botón de envío */}
        <div className="submit-section">
          {error && <div className="error-message">{error}</div>}
          {success && (
            <div className="success-message">
              ¡Modelo registrado exitosamente!
            </div>
          )}
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Registrando...' : 'Registrar Modelo'}
          </button>
        </div>

        {loading && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
          </div>
        )}
      </form>
    </div>
  );
}

export default ModelForm;