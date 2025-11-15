package com.example.especiesinvasoras.controllers;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.especiesinvasoras.models.Impacto;
import com.example.especiesinvasoras.services.ImpactoService;

@RestController
@RequestMapping("/impacto")
public class ImpactoController {

    private final ImpactoService impactoService;

    public ImpactoController(ImpactoService impactoService) {
        this.impactoService = impactoService;
    }

    @GetMapping("/getById/{id}")
    public Impacto findById(@PathVariable Integer id) {
        return this.impactoService.findById(id).orElse(null);
    }

    @PostMapping("/save")
    public Impacto save(@RequestBody Impacto impacto) {
        return this.impactoService.save(impacto);
    }

    @GetMapping("/findAll")
    public List<Impacto> findAll() {
        return this.impactoService.findAll();
    }

    @DeleteMapping("/deleteById/{id}")
    public void deleteById(@PathVariable Integer id) {
        this.impactoService.deleteById(id);
    }

    @PutMapping("/update/{id}")
    public Impacto update(@PathVariable Integer id, @RequestBody Impacto impacto) {
        impacto.setId_impacto(id);
        return this.impactoService.save(impacto);
    }
}