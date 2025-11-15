package com.example.especiesinvasoras.services;

import com.example.especiesinvasoras.models.EspecieUbicacion;
import com.example.especiesinvasoras.repositories.EspecieUbicacionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EspecieUbicacionService {

    private final EspecieUbicacionRepository especieUbicacionRepository;

    public EspecieUbicacionService(EspecieUbicacionRepository especieUbicacionRepository) {
        this.especieUbicacionRepository = especieUbicacionRepository;
    }

    public List<EspecieUbicacion> findAll() {
        return especieUbicacionRepository.findAll();
    }

    public EspecieUbicacion findById(int especieId, int ubicacionId) {
    return especieUbicacionRepository.findAll().stream()
        .filter(eu -> eu.getIdEspecie() == especieId && eu.getIdUbicacion() == ubicacionId)
        .findFirst()
        .orElse(null);
    }

    public EspecieUbicacion save(EspecieUbicacion especieUbicacion) {
        return especieUbicacionRepository.save(especieUbicacion);
    }

    public void delete(int especieId, int ubicacionId) {
    especieUbicacionRepository.findAll().stream()
        .filter(eu -> eu.getIdEspecie() == especieId && eu.getIdUbicacion() == ubicacionId)
        .findFirst()
        .ifPresent(especieUbicacionRepository::delete);
    }
}