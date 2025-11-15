package com.example.especiesinvasoras.services;

import org.springframework.stereotype.Service;
import java.util.List;
import com.example.especiesinvasoras.models.Ubicacion;
import com.example.especiesinvasoras.repositories.UbicacionRepository;

@Service
public class UbicacionService {

    private final UbicacionRepository ubicacionRepository;

    public UbicacionService(UbicacionRepository ubicacionRepository) {
        this.ubicacionRepository = ubicacionRepository;
    }

    public List<Ubicacion> findAll() {
        return ubicacionRepository.findAll();
    }

    public Ubicacion findById(int id) {
        return ubicacionRepository.findById(id).orElse(null);
    }

    public Ubicacion save(Ubicacion ubicacion) {
        return ubicacionRepository.save(ubicacion);
    }

    public void deleteById(int id) {
        ubicacionRepository.deleteById(id);
    }
}