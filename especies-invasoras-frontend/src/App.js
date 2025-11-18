import React, { useState } from 'react';
import Login from './components/Auth/Login';
import AdminDashboard from './components/Admin/AdminDashboard';
import AuditorDashboard from './components/Auditor/AuditorDashboard';
import ViewerDashboard from './components/Viewer/ViewerDashboard';
import './App.css';

function App() {
  const [userType, setUserType] = useState(null);

  const handleLogin = (type) => {
    setUserType(type);
  };

  const handleLogout = () => {
    setUserType(null);
  };

  if (!userType) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="App">
      {userType === 'admin' && <AdminDashboard onLogout={handleLogout} />}
      {userType === 'auditor' && <AuditorDashboard onLogout={handleLogout} />}
      {userType === 'viewer' && <ViewerDashboard onLogout={handleLogout} />}
    </div>
  );
}

export default App;