import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './List.css';

function RelacionesList() {
  const [especies, setEspecies] = useState([]);
  const [ubicaciones, setUbicaciones] = useState([]);
  const [impactos, setImpactos] = useState([]);
  const [metodos, setMetodos] = useState([]);
  const [relaciones, setRelaciones] = useState([]);
  
  const [formData, setFormData] = useState({
    tipo: 'especie-ubicacion',
    especieId: '',
    ubicacionId: '',
    impactoId: '',
    metodoId: '',
    fechaRegistro: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [especiesRes, ubicacionesRes, impactosRes, metodosRes] = await Promise.all([
        axios.get('http://localhost:8080/api/especies'),
        axios.get('http://localhost:8080/api/ubicaciones'),
        axios.get('http://localhost:8080/api/impactos'),
        axios.get('http://localhost:8080/api/metodos-control')
      ]);
      
      setEspecies(especiesRes.data);
      setUbicaciones(ubicacionesRes.data);
      setImpactos(impactosRes.data);
      setMetodos(metodosRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.tipo === 'especie-ubicacion') {
        await axios.post(`http://localhost:8080/api/especies/${formData.especieId}/ubicaciones/${formData.ubicacionId}`, {
          fechaRegistro: formData.fechaRegistro
        });
      } else if (formData.tipo === 'especie-impacto') {
        await axios.post(`http://localhost:8080/api/especies/${formData.especieId}/impactos/${formData.impactoId}`);
      } else if (formData.tipo === 'especie-metodo') {
        await axios.post(`http://localhost:8080/api/especies/${formData.especieId}/metodos/${formData.metodoId}`);
      }
      alert('Relación creada exitosamente');
      setFormData({...formData, especieId: '', ubicacionId: '', impactoId: '', metodoId: '', fechaRegistro: ''});
    } catch (error) {
      console.error('Error creating relation:', error);
      alert('Error al crear la relación');
    }
  };

  return (
    <div className="relaciones-container">
      <div className="admin-header">
        <h1>🔗 Gestión de Relaciones</h1>
      </div>

      <div className="relaciones-form">
        <h2>Nueva Relación</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Tipo de Relación</label>
              <select
                value={formData.tipo}
                onChange={(e) => setFormData({...formData, tipo: e.target.value})}
                required
              >
                <option value="especie-ubicacion">Especie - Ubicación</option>
                <option value="especie-impacto">Especie - Impacto</option>
                <option value="especie-metodo">Especie - Método Control</option>
              </select>
            </div>

            <div className="form-group">
              <label>Especie</label>
              <select
                value={formData.especieId}
                onChange={(e) => setFormData({...formData, especieId: e.target.value})}
                required
              >
                <option value="">Seleccione...</option>
                {especies.map(esp => (
                  <option key={esp.idEspecie} value={esp.idEspecie}>
                    {esp.nombreCientifico}
                  </option>
                ))}
              </select>
            </div>

            {formData.tipo === 'especie-ubicacion' && (
              <>
                <div className="form-group">
                  <label>Ubicación</label>
                  <select
                    value={formData.ubicacionId}
                    onChange={(e) => setFormData({...formData, ubicacionId: e.target.value})}
                    required
                  >
                    <option value="">Seleccione...</option>
                    {ubicaciones.map(ub => (
                      <option key={ub.idUbicacion} value={ub.idUbicacion}>
                        {ub.pais} - {ub.region}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Fecha de Registro</label>
                  <input
                    type="date"
                    value={formData.fechaRegistro}
                    onChange={(e) => setFormData({...formData, fechaRegistro: e.target.value})}
                    required
                  />
                </div>
              </>
            )}

            {formData.tipo === 'especie-impacto' && (
              <div className="form-group">
                <label>Impacto</label>
                <select
                  value={formData.impactoId}
                  onChange={(e) => setFormData({...formData, impactoId: e.target.value})}
                  required
                >
                  <option value="">Seleccione...</option>
                  {impactos.map(imp => (
                    <option key={imp.idImpacto} value={imp.idImpacto}>
                      {imp.tipo} - {imp.severidad}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {formData.tipo === 'especie-metodo' && (
              <div className="form-group">
                <label>Método de Control</label>
                <select
                  value={formData.metodoId}
                  onChange={(e) => setFormData({...formData, metodoId: e.target.value})}
                  required
                >
                  <option value="">Seleccione...</option>
                  {metodos.map(met => (
                    <option key={met.idMetodo} value={met.idMetodo}>
                      {met.nombre}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="form-buttons">
            <button type="submit" className="btn-primary">
              Crear Relación
            </button>
          </div>
        </form>
      </div>

      <div className="info-box">
        <h3>ℹ️ Información</h3>
        <p>Las relaciones permiten conectar especies con ubicaciones, impactos y métodos de control.</p>
        <ul>
          <li>📍 <strong>Especie-Ubicación:</strong> Registra dónde se encuentra una especie</li>
          <li>⚠️ <strong>Especie-Impacto:</strong> Asocia impactos causados por una especie</li>
          <li>🔧 <strong>Especie-Método:</strong> Define métodos de control aplicables</li>
        </ul>
      </div>
    </div>
  );
}

export default RelacionesList;