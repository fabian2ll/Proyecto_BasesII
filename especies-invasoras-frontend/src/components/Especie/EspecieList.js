import React, { useState, useEffect } from 'react';
import { especieAPI } from '../../services/api';
import SpeciesImage from './SpeciesImage';
import './EspecieList.css';

function EspecieList({ onLogout }) {
  const [especies, setEspecies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
  const [formData, setFormData] = useState({
    nombreCientifico: '',
    nombreComun: '',
    tipo: '',
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchEspecies();
  }, []);

  const fetchEspecies = async () => {
    try {
      setLoading(true);
      const response = await especieAPI.getAll();
      setEspecies(response.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching especies:', error);
      setError('Error al cargar las especies');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await especieAPI.update(editingId, formData);
      } else {
        await especieAPI.create(formData);
      }
      setFormData({ nombreCientifico: '', nombreComun: '', tipo: '' });
      setEditingId(null);
      fetchEspecies();
    } catch (error) {
      console.error('Error saving especie:', error);
      setError('Error al guardar la especie');
    }
  };

  const handleEdit = (especie) => {
    setFormData({
      nombreCientifico: especie.nombreCientifico,
      nombreComun: especie.nombreComun,
      tipo: especie.tipo,
    });
    setEditingId(especie.idEspecie);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar esta especie?')) {
      try {
        await especieAPI.delete(id);
        fetchEspecies();
      } catch (error) {
        console.error('Error deleting especie:', error);
        setError('Error al eliminar la especie');
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ nombreCientifico: '', nombreComun: '', tipo: '' });
  };

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <div className="especie-container">
      <div className="admin-header">
        <h1>👨‍💼 Gestión de Especies Invasoras</h1>
        <div className="header-actions">
          <button 
            onClick={() => setViewMode(viewMode === 'grid' ? 'table' : 'grid')}
            className="btn-view-toggle"
          >
            {viewMode === 'grid' ? '📋 Vista Tabla' : '🎴 Vista Tarjetas'}
          </button>
          {onLogout && (
            <button onClick={onLogout} className="btn-logout">Cerrar Sesión</button>
          )}
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="especie-form">
        <h2>{editingId ? '✏️ Editar Especie' : '➕ Nueva Especie'}</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Nombre Científico *</label>
            <input
              type="text"
              placeholder="Ej: Dreissena polymorpha"
              value={formData.nombreCientifico}
              onChange={(e) => setFormData({ ...formData, nombreCientifico: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Nombre Común</label>
            <input
              type="text"
              placeholder="Ej: Mejillón cebra"
              value={formData.nombreComun}
              onChange={(e) => setFormData({ ...formData, nombreComun: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Tipo *</label>
            <select
              value={formData.tipo}
              onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
              required
            >
              <option value="">Seleccione un tipo</option>
              <option value="Planta">🌱 Planta</option>
              <option value="Animal">🐾 Animal</option>
              <option value="Hongo">🍄 Hongo</option>
              <option value="Bacteria">🦠 Bacteria</option>
            </select>
          </div>
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn-primary">
            {editingId ? '💾 Actualizar' : '➕ Crear'}
          </button>
          {editingId && (
            <button type="button" onClick={handleCancel} className="btn-secondary">
              ❌ Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="especie-list">
        <div className="list-header">
          <h2>📚 Catálogo de Especies ({especies.length})</h2>
        </div>

        {especies.length === 0 ? (
          <p className="no-data">No hay especies registradas</p>
        ) : viewMode === 'grid' ? (
          <div className="especies-grid-view">
            {especies.map((especie) => (
              <div key={especie.idEspecie} className="especie-card-modern">
                <div className="card-image-wrapper">
                  <SpeciesImage 
                    scientificName={especie.nombreCientifico}
                    tipo={especie.tipo}
                    size="medium"
                  />
                  <span className="card-badge">{especie.tipo}</span>
                </div>
                <div className="card-content">
                  <h3><em>{especie.nombreCientifico}</em></h3>
                  <p className="nombre-comun">{especie.nombreComun || 'Sin nombre común'}</p>
                  <div className="card-footer">
                    <span className="id-badge">ID: {especie.idEspecie}</span>
                    <div className="card-actions">
                      <button onClick={() => handleEdit(especie)} className="btn-icon btn-edit" title="Editar">
                        ✏️
                      </button>
                      <button onClick={() => handleDelete(especie.idEspecie)} className="btn-icon btn-delete" title="Eliminar">
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Imagen</th>
                  <th>ID</th>
                  <th>Nombre Científico</th>
                  <th>Nombre Común</th>
                  <th>Tipo</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {especies.map((especie) => (
                  <tr key={especie.idEspecie}>
                    <td>
                      <SpeciesImage 
                        scientificName={especie.nombreCientifico}
                        tipo={especie.tipo}
                        size="small"
                      />
                    </td>
                    <td>{especie.idEspecie}</td>
                    <td><em>{especie.nombreCientifico}</em></td>
                    <td>{especie.nombreComun || '-'}</td>
                    <td>
                      <span className="tipo-badge">{especie.tipo}</span>
                    </td>
                    <td>
                      <button onClick={() => handleEdit(especie)} className="btn-edit">
                        Editar
                      </button>
                      <button onClick={() => handleDelete(especie.idEspecie)} className="btn-delete">
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default EspecieList;