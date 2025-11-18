import React, { useState, useEffect } from 'react';
import { iNaturalistAPI, gbifAPI, wikimediaAPI } from '../../services/api';
import './SpeciesImage.css';

function SpeciesImage({ scientificName, tipo, size = 'medium' }) {
  const [imageData, setImageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchImage();
  }, [scientificName]);

  const fetchImage = async () => {
    setLoading(true);
    setError(false);

    try {
      // Try iNaturalist first (best quality for biodiversity)
      let data = await iNaturalistAPI.searchSpecies(scientificName);
      
      // Fallback to GBIF
      if (!data || !data.imageUrl) {
        data = await gbifAPI.searchSpecies(scientificName);
      }
      
      // Fallback to Wikimedia
      if (!data || !data.imageUrl) {
        data = await wikimediaAPI.searchImage(scientificName);
      }

      if (data && data.imageUrl) {
        setImageData(data);
      } else {
        setError(true);
      }
    } catch (err) {
      console.error('Error fetching species image:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const getPlaceholderIcon = () => {
    switch (tipo?.toLowerCase()) {
      case 'planta':
        return '🌱';
      case 'animal':
        return '🐾';
      case 'hongo':
        return '🍄';
      case 'bacteria':
        return '🦠';
      default:
        return '🔬';
    }
  };

  if (loading) {
    return (
      <div className={`species-image ${size} loading`}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (error || !imageData || !imageData.imageUrl) {
    return (
      <div className={`species-image ${size} placeholder`}>
        <span className="placeholder-icon">{getPlaceholderIcon()}</span>
      </div>
    );
  }

  return (
    <div className={`species-image ${size}`}>
      <img 
        src={size === 'thumbnail' ? (imageData.thumbnailUrl || imageData.imageUrl) : imageData.imageUrl}
        alt={scientificName}
        onError={() => setError(true)}
      />
      {imageData.attribution && (
        <div className="image-attribution" title={imageData.attribution}>
          📷 {imageData.attribution}
        </div>
      )}
    </div>
  );
}

export default SpeciesImage;