import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './List.css';

function ImpactoList() {
  const [impactos, setImpactos] = useState([]);
  const [formData, setFormData] = useState({
    idImpacto: '',
    tipo: '',
    descripcion: '',
    severidad: ''
  });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    fetchImpactos();
  }, []);

  const fetchImpactos = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/impactos');
      setImpactos(response.data);
    } catch (error) {
      console.error('Error fetching impactos:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await axios.put(`http://localhost:8080/api/impactos/${formData.idImpacto}`, formData);
      } else {
        await axios.post('http://localhost:8080/api/impactos', formData);
      }
      fetchImpactos();
      resetForm();
    } catch (error) {
      console.error('Error saving impacto:', error);
    }
  };

  const handleEdit = (impacto) => {
    setFormData(impacto);
    setEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar este impacto?')) {
      try {
        await axios.delete(`http://localhost:8080/api/impactos/${id}`);
        fetchImpactos();
      } catch (error) {
        console.error('Error deleting impacto:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({ idImpacto: '', tipo: '', descripcion: '', severidad: '' });
    setEditing(false);
  };

  const getSeveridadColor = (severidad) => {
    const colors = {
      'Bajo': '#4CAF50',
      'Medio': '#FF9800',
      'Alto': '#f44336',
      'Crítico': '#d32f2f'
    };
    return colors[severidad] || '#9e9e9e';
  };

  return (
    <div className="impacto-container">
      <div className="admin-header">
        <h1>⚠️ Gestión de Impactos</h1>
      </div>

      <div className="impacto-form">
        <h2>{editing ? 'Editar Impacto' : 'Nuevo Impacto'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Tipo</label>
              <select
                value={formData.tipo}
                onChange={(e) => setFormData({...formData, tipo: e.target.value})}
                required
              >
                <option value="">Seleccione...</option>
                <option value="Ambiental">Ambiental</option>
                <option value="Económico">Económico</option>
                <option value="Social">Social</option>
                <option value="Sanitario">Sanitario</option>
              </select>
            </div>
            <div className="form-group">
              <label>Severidad</label>
              <select
                value={formData.severidad}
                onChange={(e) => setFormData({...formData, severidad: e.target.value})}
                required
              >
                <option value="">Seleccione...</option>
                <option value="Bajo">Bajo</option>
                <option value="Medio">Medio</option>
                <option value="Alto">Alto</option>
                <option value="Crítico">Crítico</option>
              </select>
            </div>
            <div className="form-group full-width">
              <label>Descripción</label>
              <textarea
                value={formData.descripcion}
                onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
                rows="3"
                required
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

      <div className="impactos-grid-view">
        {impactos.map(impacto => (
          <div key={impacto.idImpacto} className="impacto-card-modern">
            <div className="card-image-wrapper" style={{background: `linear-gradient(135deg, ${getSeveridadColor(impacto.severidad)} 0%, ${getSeveridadColor(impacto.severidad)}aa 100%)`}}>
              <span className="card-badge">{impacto.tipo}</span>
            </div>
            <div className="card-content">
              <h3>Severidad: {impacto.severidad}</h3>
              <p className="nombre-comun">{impacto.descripcion}</p>
              <div className="card-footer">
                <span className="id-badge">ID: {impacto.idImpacto}</span>
                <div className="card-actions">
                  <button onClick={() => handleEdit(impacto)} className="btn-icon btn-edit">✏️</button>
                  <button onClick={() => handleDelete(impacto.idImpacto)} className="btn-icon btn-delete">🗑️</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ImpactoList;