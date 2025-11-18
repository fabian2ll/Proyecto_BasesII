import React, { useState, useEffect } from 'react';
import { especieAPI, vistasAPI } from '../../services/api';
import SpeciesImage from '../Especie/SpeciesImage';
import './ViewerDashboard.css';

function ViewerDashboard({ onLogout }) {
  const [especies, setEspecies] = useState([]);
  const [reporteCompleto, setReporteCompleto] = useState([]);
  const [especiesAltoRiesgo, setEspeciesAltoRiesgo] = useState([]);
  const [activeView, setActiveView] = useState('especies');
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [especiesRes, reporteRes, riesgoRes] = await Promise.all([
        especieAPI.getAll(),
        vistasAPI.getReporteCompleto(),
        vistasAPI.getEspeciesAltoRiesgo()
      ]);
      
      setEspecies(especiesRes.data);
      setReporteCompleto(reporteRes.data);
      setEspeciesAltoRiesgo(riesgoRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredEspecies = especies.filter(e =>
    e.nombreCientifico?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.nombreComun?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderEspeciesList = () => (
    <div className="view-content">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Buscar especies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="especies-grid">
        {filteredEspecies.map(especie => (
          <div key={especie.idEspecie} className="especie-card">
            <SpeciesImage 
              scientificName={especie.nombreCientifico}
              tipo={especie.tipo}
              size="medium"
            />
            <div className="card-body">
              <h3><em>{especie.nombreCientifico}</em></h3>
              <p className="nombre-comun">{especie.nombreComun || 'Sin nombre común'}</p>
              <div className="especie-badge">{especie.tipo}</div>
              <div className="especie-id">ID: {especie.idEspecie}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );


  const renderReporteCompleto = () => (
    <div className="view-content">
      <div className="table-responsive">
        <table className="viewer-table">
          <thead>
            <tr>
              <th>Especie</th>
              <th>Ubicación</th>
              <th>Región</th>
              <th>Abundancia</th>
              <th>Impacto</th>
              <th>Severidad</th>
              <th>Método Control</th>
              <th>Efectividad</th>
            </tr>
          </thead>
          <tbody>
            {reporteCompleto.map((item, index) => (
              <tr key={index}>
                <td><em>{item.NOMBRE_CIENTIFICO}</em></td>
                <td>{item.NOMBRE_UBICACION || '-'}</td>
                <td>{item.REGION || '-'}</td>
                <td>
                  <span className={`badge-abundancia ${item.ABUNDANCIA?.toLowerCase()}`}>
                    {item.ABUNDANCIA || '-'}
                  </span>
                </td>
                <td>{item.IMPACTO || '-'}</td>
                <td>
                  <span className={`badge-severidad ${item.SEVERIDAD?.toLowerCase()}`}>
                    {item.SEVERIDAD || '-'}
                  </span>
                </td>
                <td>{item.NOMBRE_METODO || '-'}</td>
                <td>
                  <span className={`badge-efectividad ${item.EFECTIVIDAD?.toLowerCase()}`}>
                    {item.EFECTIVIDAD || '-'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderEspeciesAltoRiesgo = () => (
    <div className="view-content">
      <div className="alert-info">
        <strong>⚠️ Especies de Alto Riesgo</strong>
        <p>Estas especies presentan alto riesgo debido a su abundancia o severidad de impacto</p>
      </div>

      <div className="riesgo-grid">
        {especiesAltoRiesgo.map((especie, index) => (
          <div key={index} className="riesgo-card">
            <div className="riesgo-header">
              <h3><em>{especie.NOMBRE_CIENTIFICO}</em></h3>
              <span className="badge-riesgo">ALTO RIESGO</span>
            </div>
            <p className="nombre-comun">{especie.NOMBRE_COMUN}</p>
            <div className="riesgo-stats">
              <div className="stat">
                <span className="stat-label">Ubicaciones:</span>
                <span className="stat-value">{especie.NUM_UBICACIONES}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Impactos:</span>
                <span className="stat-value">{especie.NUM_IMPACTOS}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Tipo:</span>
                <span className="stat-value">{especie.TIPO}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  if (loading) return <div className="loading">Cargando información...</div>;

  return (
    <div className="viewer-dashboard">
      <header className="dashboard-header">
        <h1>👁️ Consulta de Especies Invasoras</h1>
        <button onClick={onLogout} className="btn-logout">Cerrar Sesión</button>
      </header>

      <nav className="view-nav">
        <button
          className={`nav-btn ${activeView === 'especies' ? 'active' : ''}`}
          onClick={() => setActiveView('especies')}
        >
          📋 Catálogo de Especies
        </button>
        <button
          className={`nav-btn ${activeView === 'reporte' ? 'active' : ''}`}
          onClick={() => setActiveView('reporte')}
        >
          📊 Reporte Completo
        </button>
        <button
          className={`nav-btn ${activeView === 'riesgo' ? 'active' : ''}`}
          onClick={() => setActiveView('riesgo')}
        >
          ⚠️ Alto Riesgo
        </button>
      </nav>

      <main className="viewer-main">
        {activeView === 'especies' && renderEspeciesList()}
        {activeView === 'reporte' && renderReporteCompleto()}
        {activeView === 'riesgo' && renderEspeciesAltoRiesgo()}
      </main>
    </div>
  );
}

export default ViewerDashboard;