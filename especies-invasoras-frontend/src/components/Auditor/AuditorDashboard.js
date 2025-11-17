import React, { useState, useEffect } from 'react';
import { auditoriaAPI } from '../../services/api';
import './AuditorDashboard.css';

function AuditorDashboard({ onLogout }) {
  const [auditorias, setAuditorias] = useState({});
  const [selectedTable, setSelectedTable] = useState('especie');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAuditorias();
  }, []);

  const fetchAuditorias = async () => {
    try {
      setLoading(true);
      const response = await auditoriaAPI.getTodasAuditorias();
      setAuditorias(response.data);
    } catch (error) {
      console.error('Error fetching auditorías:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleString('es-CO');
  };

  const tableNames = {
    especie: 'Especies',
    ubicacion: 'Ubicaciones',
    impacto: 'Impactos',
    metodoControl: 'Métodos de Control',
    especieUbicacion: 'Especie-Ubicación',
    especieImpacto: 'Especie-Impacto',
    especieMetodoControl: 'Especie-Método Control'
  };

  if (loading) return <div className="loading">Cargando auditorías...</div>;

  return (
    <div className="auditor-dashboard">
      <header className="dashboard-header">
        <h1>🔍 Panel de Auditoría</h1>
        <button onClick={onLogout} className="btn-logout">Cerrar Sesión</button>
      </header>

      <div className="auditor-content">
        <aside className="audit-sidebar">
          <h3>Tablas</h3>
          <nav>
            {Object.keys(tableNames).map(key => (
              <button
                key={key}
                className={`sidebar-btn ${selectedTable === key ? 'active' : ''}`}
                onClick={() => setSelectedTable(key)}
              >
                {tableNames[key]}
                <span className="badge">{auditorias[key]?.length || 0}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="audit-main">
          <div className="audit-header">
            <h2>Auditoría de {tableNames[selectedTable]}</h2>
            <button onClick={fetchAuditorias} className="btn-refresh">
              🔄 Actualizar
            </button>
          </div>

          <div className="audit-table-container">
            {auditorias[selectedTable]?.length === 0 ? (
              <p className="no-data">No hay registros de auditoría para esta tabla</p>
            ) : (
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Usuario</th>
                    <th>Fecha</th>
                    <th>Descripción</th>
                    <th>Tabla</th>
                  </tr>
                </thead>
                <tbody>
                  {auditorias[selectedTable]?.map((audit, index) => (
                    <tr key={index}>
                      <td>{audit.ID_AUDITORIA}</td>
                      <td>{audit.USUARIO}</td>
                      <td>{formatDate(audit.FECHA)}</td>
                      <td>{audit.DESCRIPCION}</td>
                      <td><span className="table-badge">{audit.TABLA_AFECTADA}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="audit-stats">
            <div className="stat-card">
              <h4>Total Registros</h4>
              <p className="stat-number">{auditorias[selectedTable]?.length || 0}</p>
            </div>
            <div className="stat-card">
              <h4>Última Actualización</h4>
              <p className="stat-text">
                {auditorias[selectedTable]?.[0]?.FECHA 
                  ? formatDate(auditorias[selectedTable][0].FECHA)
                  : 'N/A'}
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AuditorDashboard;