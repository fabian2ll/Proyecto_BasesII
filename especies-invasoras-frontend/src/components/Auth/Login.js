import React, { useState } from 'react';
import './Login.css';

function Login({ onLogin }) {
  const [userType, setUserType] = useState('');

  const handleLogin = (type) => {
    setUserType(type);
    onLogin(type);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Sistema de Gestión de Especies Invasoras</h1>
        <p>Seleccione su tipo de usuario:</p>
        
        <div className="user-type-buttons">
          <button 
            className="btn-user-type admin"
            onClick={() => handleLogin('admin')}
          >
            <i className="icon">👨‍💼</i>
            <span>Administrador</span>
            <small>Acceso completo al sistema</small>
          </button>

          <button 
            className="btn-user-type auditor"
            onClick={() => handleLogin('auditor')}
          >
            <i className="icon">🔍</i>
            <span>Auditor</span>
            <small>Consulta de auditorías</small>
          </button>

          <button 
            className="btn-user-type viewer"
            onClick={() => handleLogin('viewer')}
          >
            <i className="icon">👁️</i>
            <span>Consulta</span>
            <small>Solo lectura</small>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;