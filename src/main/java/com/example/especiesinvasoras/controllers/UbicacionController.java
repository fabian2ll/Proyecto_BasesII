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

import com.example.especiesinvasoras.models.Ubicacion;
import com.example.especiesinvasoras.services.UbicacionService;

@RestController
@RequestMapping("/ubicacion")
public class UbicacionController {

    private final UbicacionService ubicacionService;

    public UbicacionController(UbicacionService ubicacionService) {
        this.ubicacionService = ubicacionService;
    }

    @GetMapping("/getById/{id}")
    public Ubicacion findById(@PathVariable Integer id) {
        return this.ubicacionService.findById(id);
    }

    @PostMapping("/save")
    public Ubicacion save(@RequestBody Ubicacion ubicacion) {
        return this.ubicacionService.save(ubicacion);
    }

    @GetMapping("/findAll")
    public List<Ubicacion> findAll() {
        return this.ubicacionService.findAll();
    }

    @DeleteMapping("/deleteById/{id}")
    public void deleteById(@PathVariable Integer id) {
        this.ubicacionService.deleteById(id);
    }

    @PutMapping("/update/{id}")
    public Ubicacion update(@PathVariable Integer id, @RequestBody Ubicacion ubicacion) {
        ubicacion.setId_ubicacion(id);
        return this.ubicacionService.save(ubicacion);
    }
}