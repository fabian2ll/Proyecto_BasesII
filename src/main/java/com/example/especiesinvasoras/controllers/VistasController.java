package com.example.especiesinvasoras.controllers;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/vistas")
public class VistasController {

    private final JdbcTemplate jdbcTemplate;

    public VistasController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @GetMapping("/especies-ubicaciones")
    public List<Map<String, Object>> getEspeciesUbicaciones() {
        return jdbcTemplate.queryForList("SELECT * FROM V_Especies_Ubicaciones");
    }

    @GetMapping("/especies-impactos")
    public List<Map<String, Object>> getEspeciesImpactos() {
        return jdbcTemplate.queryForList("SELECT * FROM V_Especies_Impactos");
    }

    @GetMapping("/especies-metodos-control")
    public List<Map<String, Object>> getEspeciesMetodosControl() {
        return jdbcTemplate.queryForList("SELECT * FROM V_Especies_MetodosControl");
    }

    @GetMapping("/impactos-especie")
    public List<Map<String, Object>> getImpactosEspecie() {
        return jdbcTemplate.queryForList("SELECT * FROM V_Impactos_Especie");
    }

    @GetMapping("/resumen-especies-ubicacion")
    public List<Map<String, Object>> getResumenEspeciesUbicacion() {
        return jdbcTemplate.queryForList("SELECT * FROM v_resumen_especies_ubicacion");
    }

    @GetMapping("/reporte-completo")
    public List<Map<String, Object>> getReporteCompleto() {
        return jdbcTemplate.queryForList("SELECT * FROM v_reporte_especies_completo");
    }

    @GetMapping("/especies-alto-riesgo")
    public List<Map<String, Object>> getEspeciesAltoRiesgo() {
        return jdbcTemplate.queryForList("SELECT * FROM v_especies_alto_riesgo");
    }
}