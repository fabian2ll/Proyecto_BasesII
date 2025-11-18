import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './List.css';

function MetodoControlList() {
  const [metodos, setMetodos] = useState([]);
  const [formData, setFormData] = useState({
    idMetodo: '',
    nombre: '',
    descripcion: '',
    efectividad: ''
  });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    fetchMetodos();
  }, []);

  const fetchMetodos = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/metodos-control');
      setMetodos(response.data);
    } catch (error) {
      console.error('Error fetching metodos:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await axios.put(`http://localhost:8080/api/metodos-control/${formData.idMetodo}`, formData);
      } else {
        await axios.post('http://localhost:8080/api/metodos-control', formData);
      }
      fetchMetodos();
      resetForm();
    } catch (error) {
      console.error('Error saving metodo:', error);
    }
  };

  const handleEdit = (metodo) => {
    setFormData(metodo);
    setEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar este método?')) {
      try {
        await axios.delete(`http://localhost:8080/api/metodos-control/${id}`);
        fetchMetodos();
      } catch (error) {
        console.error('Error deleting metodo:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({ idMetodo: '', nombre: '', descripcion: '', efectividad: '' });
    setEditing(false);
  };

  return (
    <div className="metodo-container">
      <div className="admin-header">
        <h1>🔧 Gestión de Métodos de Control</h1>
      </div>

      <div className="metodo-form">
        <h2>{editing ? 'Editar Método' : 'Nuevo Método de Control'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Nombre</label>
              <input
                type="text"
                value={formData.nombre}
                onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Efectividad (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={formData.efectividad}
                onChange={(e) => setFormData({...formData, efectividad: e.target.value})}
                required
              />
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

      <div className="metodos-grid-view">
        {metodos.map(metodo => (
          <div key={metodo.idMetodo} className="metodo-card-modern">
            <div className="card-image-wrapper" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
              <span className="card-badge">{metodo.efectividad}% Efectivo</span>
            </div>
            <div className="card-content">
              <h3>{metodo.nombre}</h3>
              <p className="nombre-comun">{metodo.descripcion}</p>
              <div className="card-footer">
                <span className="id-badge">ID: {metodo.idMetodo}</span>
                <div className="card-actions">
                  <button onClick={() => handleEdit(metodo)} className="btn-icon btn-edit">✏️</button>
                  <button onClick={() => handleDelete(metodo.idMetodo)} className="btn-icon btn-delete">🗑️</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MetodoControlList;