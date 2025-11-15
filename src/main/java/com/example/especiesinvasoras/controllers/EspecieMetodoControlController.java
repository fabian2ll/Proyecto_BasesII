package com.example.especiesinvasoras.controllers;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.especiesinvasoras.models.EspecieMetodoControl;
import com.example.especiesinvasoras.services.EspecieMetodoControlService;

@RestController
@RequestMapping("/especieMetodoControl")
public class EspecieMetodoControlController {

    private final EspecieMetodoControlService especieMetodoControlService;

    public EspecieMetodoControlController(EspecieMetodoControlService especieMetodoControlService) {
        this.especieMetodoControlService = especieMetodoControlService;
    }

    @GetMapping("/findAll")
    public List<EspecieMetodoControl> findAll() {
        return this.especieMetodoControlService.findAll();
    }

    @PostMapping("/save")
    public EspecieMetodoControl save(@RequestBody EspecieMetodoControl especieMetodoControl) {
        return this.especieMetodoControlService.save(especieMetodoControl);
    }

    @DeleteMapping("/delete/{idEspecie}/{idMetodo}")
    public void delete(@PathVariable int idEspecie, @PathVariable int idMetodo) {
        this.especieMetodoControlService.delete(idEspecie, idMetodo);
    }
}