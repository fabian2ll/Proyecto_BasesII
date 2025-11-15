package com.example.especiesinvasoras.services;

import com.example.especiesinvasoras.models.Especie;
import com.example.especiesinvasoras.repositories.EspecieRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EspecieService {

    private final EspecieRepository especieRepository;

    public EspecieService(EspecieRepository especieRepository) {
        this.especieRepository = especieRepository;
    }

    public List<Especie> findAll() {
        return especieRepository.findAll();
    }

    public Optional<Especie> findById(int id) {
        return especieRepository.findById(id);
    }

    public Especie save(Especie especie) {
        return especieRepository.save(especie);
    }

    public void deleteById(int id) {
        especieRepository.deleteById(id);
    }
}