import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// iNaturalist API for species images
export const iNaturalistAPI = {
  searchSpecies: async (scientificName) => {
    try {
      const response = await axios.get('https://api.inaturalist.org/v1/taxa', {
        params: {
          q: scientificName,
          locale: 'es',
          per_page: 1
        }
      });
      
      if (response.data.results && response.data.results.length > 0) {
        const taxon = response.data.results[0];
        return {
          imageUrl: taxon.default_photo?.medium_url || taxon.default_photo?.url,
          thumbnailUrl: taxon.default_photo?.square_url,
          attribution: taxon.default_photo?.attribution,
          commonName: taxon.preferred_common_name,
          wikiUrl: taxon.wikipedia_url
        };
      }
      return null;
    } catch (error) {
      console.error('Error fetching from iNaturalist:', error);
      return null;
    }
  }
};

// GBIF API (Global Biodiversity Information Facility)
export const gbifAPI = {
  searchSpecies: async (scientificName) => {
    try {
      const response = await axios.get('https://api.gbif.org/v1/species/match', {
        params: {
          name: scientificName,
          verbose: true
        }
      });
      
      if (response.data.usageKey) {
        const mediaResponse = await axios.get(`https://api.gbif.org/v1/species/${response.data.usageKey}/media`);
        if (mediaResponse.data.results && mediaResponse.data.results.length > 0) {
          const image = mediaResponse.data.results[0];
          return {
            imageUrl: image.identifier,
            thumbnailUrl: image.identifier,
            attribution: image.creator || image.publisher,
            license: image.license
          };
        }
      }
      return null;
    } catch (error) {
      console.error('Error fetching from GBIF:', error);
      return null;
    }
  }
};

// Wikimedia Commons API
export const wikimediaAPI = {
  searchImage: async (scientificName) => {
    try {
      const response = await axios.get('https://commons.wikimedia.org/w/api.php', {
        params: {
          action: 'query',
          format: 'json',
          prop: 'pageimages|info',
          generator: 'search',
          gsrsearch: scientificName,
          gsrlimit: 1,
          piprop: 'original|thumbnail',
          pithumbsize: 500,
          origin: '*'
        }
      });
      
      if (response.data.query && response.data.query.pages) {
        const pages = Object.values(response.data.query.pages);
        if (pages.length > 0 && pages[0].original) {
          return {
            imageUrl: pages[0].original.source,
            thumbnailUrl: pages[0].thumbnail?.source,
            pageUrl: pages[0].fullurl
          };
        }
      }
      return null;
    } catch (error) {
      console.error('Error fetching from Wikimedia:', error);
      return null;
    }
  }
};



// Especie API
export const especieAPI = {
  getAll: () => api.get('/especie/findAll'),
  getById: (id) => api.get(`/especie/getById/${id}`),
  create: (especie) => api.post('/especie/save', especie),
  update: (id, especie) => api.put(`/especie/update/${id}`, especie),
  delete: (id) => api.delete(`/especie/deleteById/${id}`),
};

// Ubicacion API
export const ubicacionAPI = {
  getAll: () => api.get('/ubicacion/findAll'),
  getById: (id) => api.get(`/ubicacion/getById/${id}`),
  create: (ubicacion) => api.post('/ubicacion/save', ubicacion),
  update: (id, ubicacion) => api.put(`/ubicacion/update/${id}`, ubicacion),
  delete: (id) => api.delete(`/ubicacion/deleteById/${id}`),
};

// Impacto API
export const impactoAPI = {
  getAll: () => api.get('/impacto/findAll'),
  getById: (id) => api.get(`/impacto/getById/${id}`),
  create: (impacto) => api.post('/impacto/save', impacto),
  update: (id, impacto) => api.put(`/impacto/update/${id}`, impacto),
  delete: (id) => api.delete(`/impacto/deleteById/${id}`),
};

// MetodoControl API
export const metodoControlAPI = {
  getAll: () => api.get('/metodoControl/findAll'),
  getById: (id) => api.get(`/metodoControl/getById/${id}`),
  create: (metodo) => api.post('/metodoControl/save', metodo),
  update: (id, metodo) => api.put(`/metodoControl/update/${id}`, metodo),
  delete: (id) => api.delete(`/metodoControl/deleteById/${id}`),
};

// EspecieUbicacion API
export const especieUbicacionAPI = {
  getAll: () => api.get('/especie-ubicacion/findAll'),
  create: (data) => api.post('/especie-ubicacion/save', data),
  delete: (idEspecie, idUbicacion) => 
    api.delete(`/especie-ubicacion/delete/${idEspecie}/${idUbicacion}`),
};

// EspecieImpacto API
export const especieImpactoAPI = {
  getAll: () => api.get('/especie-impacto/findAll'),
  create: (data) => api.post('/especie-impacto/save', data),
  delete: (idEspecie, idImpacto) => 
    api.delete(`/especie-impacto/delete/${idEspecie}/${idImpacto}`),
};

// EspecieMetodoControl API
export const especieMetodoControlAPI = {
  getAll: () => api.get('/especieMetodoControl/findAll'),
  create: (data) => api.post('/especieMetodoControl/save', data),
  delete: (idEspecie, idMetodo) => 
    api.delete(`/especieMetodoControl/delete/${idEspecie}/${idMetodo}`),
};

// Auditoría API
export const auditoriaAPI = {
  getAuditoriaEspecie: () => api.get('/auditoria/especie'),
  getAuditoriaUbicacion: () => api.get('/auditoria/ubicacion'),
  getAuditoriaImpacto: () => api.get('/auditoria/impacto'),
  getAuditoriaMetodoControl: () => api.get('/auditoria/metodoControl'),
  getAuditoriaEspecieUbicacion: () => api.get('/auditoria/especieUbicacion'),
  getAuditoriaEspecieImpacto: () => api.get('/auditoria/especieImpacto'),
  getAuditoriaEspecieMetodoControl: () => api.get('/auditoria/especieMetodoControl'),
  getTodasAuditorias: () => api.get('/auditoria/todas'),
};

// Vistas API
export const vistasAPI = {
  getEspeciesUbicaciones: () => api.get('/vistas/especies-ubicaciones'),
  getEspeciesImpactos: () => api.get('/vistas/especies-impactos'),
  getEspeciesMetodosControl: () => api.get('/vistas/especies-metodos-control'),
  getImpactosEspecie: () => api.get('/vistas/impactos-especie'),
  getResumenEspeciesUbicacion: () => api.get('/vistas/resumen-especies-ubicacion'),
  getReporteCompleto: () => api.get('/vistas/reporte-completo'),
  getEspeciesAltoRiesgo: () => api.get('/vistas/especies-alto-riesgo'),
};

export default api;