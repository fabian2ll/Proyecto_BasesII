package com.example.especiesinvasoras.controllers;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.especiesinvasoras.models.EspecieUbicacion;
import com.example.especiesinvasoras.services.EspecieUbicacionService;

@RestController
@RequestMapping("/especie-ubicacion")
public class EspecieUbicacionController {

    private final EspecieUbicacionService especieUbicacionService;

    public EspecieUbicacionController(EspecieUbicacionService especieUbicacionService) {
        this.especieUbicacionService = especieUbicacionService;
    }

    @GetMapping("/findAll")
    public List<EspecieUbicacion> findAll() {
        return this.especieUbicacionService.findAll();
    }

    @PostMapping("/save")
    public EspecieUbicacion save(@RequestBody EspecieUbicacion especieUbicacion) {
        return this.especieUbicacionService.save(especieUbicacion);
    }

    @DeleteMapping("/delete/{idEspecie}/{idUbicacion}")
    public void delete(@PathVariable int idEspecie, @PathVariable int idUbicacion) {
        this.especieUbicacionService.delete(idEspecie, idUbicacion);
    }
}