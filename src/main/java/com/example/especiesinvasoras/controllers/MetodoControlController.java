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

import com.example.especiesinvasoras.models.MetodoControl;
import com.example.especiesinvasoras.services.MetodoControlService;

@RestController
@RequestMapping("/metodoControl")
public class MetodoControlController {

    private final MetodoControlService metodoControlService;

    public MetodoControlController(MetodoControlService metodoControlService) {
        this.metodoControlService = metodoControlService;
    }

    @GetMapping("/getById/{id}")
    public MetodoControl findById(@PathVariable Integer id) {
        return this.metodoControlService.findById(id).orElse(null);
    }

    @PostMapping("/save")
    public MetodoControl save(@RequestBody MetodoControl metodoControl) {
        return this.metodoControlService.save(metodoControl);
    }

    @GetMapping("/findAll")
    public List<MetodoControl> findAll() {
        return this.metodoControlService.findAll();
    }

    @DeleteMapping("/deleteById/{id}")
    public void deleteById(@PathVariable Integer id) {
        this.metodoControlService.deleteById(id);
    }

    @PutMapping("/update/{id}")
    public MetodoControl update(@PathVariable Integer id, @RequestBody MetodoControl metodoControl) {
        metodoControl.setIdMetodo(id);
        return this.metodoControlService.save(metodoControl);
    }
}