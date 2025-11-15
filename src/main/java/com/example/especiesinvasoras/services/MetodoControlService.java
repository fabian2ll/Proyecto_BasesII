package com.example.especiesinvasoras.services;

import com.example.especiesinvasoras.models.MetodoControl;
import com.example.especiesinvasoras.repositories.MetodoControlRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MetodoControlService {

    private final MetodoControlRepository metodoControlRepository;

    public MetodoControlService(MetodoControlRepository metodoControlRepository) {
        this.metodoControlRepository = metodoControlRepository;
    }

    public List<MetodoControl> findAll() {
        return metodoControlRepository.findAll();
    }

    public Optional<MetodoControl> findById(int id) {
        return metodoControlRepository.findById(id);
    }

    public MetodoControl save(MetodoControl metodoControl) {
        return metodoControlRepository.save(metodoControl);
    }

    public void deleteById(int id) {
        metodoControlRepository.deleteById(id);
    }
}