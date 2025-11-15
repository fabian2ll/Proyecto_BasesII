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

import com.example.especiesinvasoras.models.Especie;
import com.example.especiesinvasoras.services.EspecieService;

@RestController
@RequestMapping("/especie")
public class EspecieController {

    private final EspecieService especieService;

    public EspecieController(EspecieService especieService) {
        this.especieService = especieService;
    }

    @GetMapping("/getById/{id}")
    public Especie findById(@PathVariable Integer id) {
        return this.especieService.findById(id).orElse(null);
    }

    @PostMapping("/save")
    public Especie save(@RequestBody Especie especie) {
        return this.especieService.save(especie);
    }

    @GetMapping("/findAll")
    public List<Especie> findAll() {
        return this.especieService.findAll();
    }

    @DeleteMapping("/deleteById/{id}")
    public void deleteById(@PathVariable Integer id) {
        this.especieService.deleteById(id);
    }

    @PutMapping("/update/{id}")
    public Especie update(@PathVariable Integer id, @RequestBody Especie especie) {
        especie.setIdEspecie(id);
        return this.especieService.save(especie);
    }
}