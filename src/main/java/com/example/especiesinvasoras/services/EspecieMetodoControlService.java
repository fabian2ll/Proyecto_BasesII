package com.example.especiesinvasoras.services;

import com.example.especiesinvasoras.models.EspecieMetodoControl;
import com.example.especiesinvasoras.repositories.EspecieMetodoControlRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EspecieMetodoControlService {

    private final EspecieMetodoControlRepository especieMetodoControlRepository;

    public EspecieMetodoControlService(EspecieMetodoControlRepository especieMetodoControlRepository) {
        this.especieMetodoControlRepository = especieMetodoControlRepository;
    }

    public List<EspecieMetodoControl> findAll() {
        return especieMetodoControlRepository.findAll();
    }

    public EspecieMetodoControl save(EspecieMetodoControl especieMetodoControl) {
        return especieMetodoControlRepository.save(especieMetodoControl);
    }

    public void delete(int idEspecie, int idMetodo) {
        // Para eliminar con clave compuesta, primero buscamos y luego eliminamos
        especieMetodoControlRepository.findAll().stream()
            .filter(emc -> emc.getIdEspecie() == idEspecie && emc.getIdMetodo() == idMetodo)
            .findFirst()
            .ifPresent(especieMetodoControlRepository::delete);
    }
}