package com.example.especiesinvasoras.controllers;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.especiesinvasoras.models.EspecieImpacto;
import com.example.especiesinvasoras.services.EspecieImpactoService;

@RestController
@RequestMapping("/especie-impacto")
public class EspecieImpactoController {

    private final EspecieImpactoService especieImpactoService;

    public EspecieImpactoController(EspecieImpactoService especieImpactoService) {
        this.especieImpactoService = especieImpactoService;
    }

    @GetMapping("/findAll")
    public List<EspecieImpacto> findAll() {
        return this.especieImpactoService.findAll();
    }

    @PostMapping("/save")
    public EspecieImpacto save(@RequestBody EspecieImpacto especieImpacto) {
        return this.especieImpactoService.save(especieImpacto);
    }

    @DeleteMapping("/delete/{idEspecie}/{idImpacto}")
    public void delete(@PathVariable int idEspecie, @PathVariable int idImpacto) {
        this.especieImpactoService.delete(idEspecie, idImpacto);
    }
}