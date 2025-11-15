package com.example.especiesinvasoras.services;

import com.example.especiesinvasoras.models.EspecieImpacto;
import com.example.especiesinvasoras.repositories.EspecieImpactoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EspecieImpactoService {

    private final EspecieImpactoRepository especieImpactoRepository;

    public EspecieImpactoService(EspecieImpactoRepository especieImpactoRepository) {
        this.especieImpactoRepository = especieImpactoRepository;
    }

    public List<EspecieImpacto> findAll() {
        return especieImpactoRepository.findAll();
    }

    public EspecieImpacto save(EspecieImpacto especieImpacto) {
        return especieImpactoRepository.save(especieImpacto);
    }

    public void delete(int idEspecie, int idImpacto) {
        // Para eliminar con clave compuesta, primero buscamos y luego eliminamos
        // Usar los métodos helper definidos en el modelo embebido (getIdEspecie / getIdImpacto)
        especieImpactoRepository.findAll().stream()
            .filter(ei -> ei.getIdEspecie() == idEspecie && ei.getIdImpacto() == idImpacto)
            .findFirst()
            .ifPresent(especieImpactoRepository::delete);
    }
}