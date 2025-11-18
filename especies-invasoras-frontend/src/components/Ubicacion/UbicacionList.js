import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './List.css';

function UbicacionList() {
  const [ubicaciones, setUbicaciones] = useState([]);
  const [formData, setFormData] = useState({
    idUbicacion: '',
    pais: '',
    region: '',
    coordenadas: ''
  });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    fetchUbicaciones();
  }, []);

  const fetchUbicaciones = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/ubicaciones');
      setUbicaciones(response.data);
    } catch (error) {
      console.error('Error fetching ubicaciones:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await axios.put(`http://localhost:8080/api/ubicaciones/${formData.idUbicacion}`, formData);
      } else {
        await axios.post('http://localhost:8080/api/ubicaciones', formData);
      }
      fetchUbicaciones();
      resetForm();
    } catch (error) {
      console.error('Error saving ubicacion:', error);
    }
  };

  const handleEdit = (ubicacion) => {
    setFormData(ubicacion);
    setEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar esta ubicación?')) {
      try {
        await axios.delete(`http://localhost:8080/api/ubicaciones/${id}`);
        fetchUbicaciones();
      } catch (error) {
        console.error('Error deleting ubicacion:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({ idUbicacion: '', pais: '', region: '', coordenadas: '' });
    setEditing(false);
  };

  return (
    <div className="ubicacion-container">
      <div className="admin-header">
        <h1>📍 Gestión de Ubicaciones</h1>
      </div>

      <div className="ubicacion-form">
        <h2>{editing ? 'Editar Ubicación' : 'Nueva Ubicación'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>País</label>
              <input
                type="text"
                value={formData.pais}
                onChange={(e) => setFormData({...formData, pais: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Región</label>
              <input
                type="text"
                value={formData.region}
                onChange={(e) => setFormData({...formData, region: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Coordenadas</label>
              <input
                type="text"
                value={formData.coordenadas}
                onChange={(e) => setFormData({...formData, coordenadas: e.target.value})}
                placeholder="Ej: 10.0000, -84.0000"
              />
            </div>
          </div>
          <div className="form-buttons">
            <button type="submit" className="btn-primary">
              {editing ? 'Actualizar' : 'Guardar'}
            </button>
            {editing && (
              <button type="button" onClick={resetForm} className="btn-secondary">
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="ubicaciones-grid-view">
        {ubicaciones.map(ubicacion => (
          <div key={ubicacion.idUbicacion} className="ubicacion-card-modern">
            <div className="card-image-wrapper" style={{background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)'}}>
              <span className="card-badge">{ubicacion.pais}</span>
            </div>
            <div className="card-content">
              <h3>{ubicacion.region}</h3>
              {ubicacion.coordenadas && (
                <p className="nombre-comun">📌 {ubicacion.coordenadas}</p>
              )}
              <div className="card-footer">
                <span className="id-badge">ID: {ubicacion.idUbicacion}</span>
                <div className="card-actions">
                  <button onClick={() => handleEdit(ubicacion)} className="btn-icon btn-edit">✏️</button>
                  <button onClick={() => handleDelete(ubicacion.idUbicacion)} className="btn-icon btn-delete">🗑️</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UbicacionList;