import React, { useState } from 'react';
import EspecieList from '../Especie/EspecieList';
import UbicacionList from '../Ubicacion/UbicacionList';
import ImpactoList from '../Impacto/ImpactoList';
import MetodoControlList from '../MetodoControl/MetodoControlList';
import RelacionesList from '../Relaciones/RelacionesList';
import './AdminDashboard.css';

function AdminDashboard({ onLogout }) {
  const [activeSection, setActiveSection] = useState('especies');

  const sections = [
    { id: 'especies', name: 'Especies', icon: '🦎', component: EspecieList },
    { id: 'ubicaciones', name: 'Ubicaciones', icon: '📍', component: UbicacionList },
    { id: 'impactos', name: 'Impactos', icon: '⚠️', component: ImpactoList },
    { id: 'metodos', name: 'Métodos Control', icon: '🔧', component: MetodoControlList },
    { id: 'relaciones', name: 'Relaciones', icon: '🔗', component: RelacionesList }
  ];

  const ActiveComponent = sections.find(s => s.id === activeSection)?.component || EspecieList;

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <h2>🌿 Admin Panel</h2>
        </div>
        <nav className="sidebar-nav">
          {sections.map(section => (
            <button
              key={section.id}
              className={`nav-item ${activeSection === section.id ? 'active' : ''}`}
              onClick={() => setActiveSection(section.id)}
            >
              <span className="nav-icon">{section.icon}</span>
              <span className="nav-text">{section.name}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button onClick={onLogout} className="btn-logout-sidebar">
            🚪 Cerrar Sesión
          </button>
        </div>
      </aside>
      
      <main className="admin-main">
        <ActiveComponent />
      </main>
    </div>
  );
}

export default AdminDashboard;