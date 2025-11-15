package com.example.especiesinvasoras.services;

import com.example.especiesinvasoras.models.Impacto;
import com.example.especiesinvasoras.repositories.ImpactoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ImpactoService {

    private final ImpactoRepository impactoRepository;

    public ImpactoService(ImpactoRepository impactoRepository) {
        this.impactoRepository = impactoRepository;
    }

    public List<Impacto> findAll() {
        return impactoRepository.findAll();
    }

    public Optional<Impacto> findById(int id) {
        return impactoRepository.findById(id);
    }

    public Impacto save(Impacto impacto) {
        return impactoRepository.save(impacto);
    }

    public void deleteById(int id) {
        impactoRepository.deleteById(id);
    }
}