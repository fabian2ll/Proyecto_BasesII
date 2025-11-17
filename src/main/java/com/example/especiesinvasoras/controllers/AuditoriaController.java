package com.example.especiesinvasoras.controllers;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/auditoria")
public class AuditoriaController {

    private final JdbcTemplate jdbcTemplate;

    public AuditoriaController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @GetMapping("/especie")
    public List<Map<String, Object>> getAuditoriaEspecie() {
        return jdbcTemplate.queryForList("SELECT * FROM AUD_ESPECIE ORDER BY FECHA DESC");
    }

    @GetMapping("/ubicacion")
    public List<Map<String, Object>> getAuditoriaUbicacion() {
        return jdbcTemplate.queryForList("SELECT * FROM AUD_UBICACION ORDER BY FECHA DESC");
    }

    @GetMapping("/impacto")
    public List<Map<String, Object>> getAuditoriaImpacto() {
        return jdbcTemplate.queryForList("SELECT * FROM AUD_IMPACTO ORDER BY FECHA DESC");
    }

    @GetMapping("/metodoControl")
    public List<Map<String, Object>> getAuditoriaMetodoControl() {
        return jdbcTemplate.queryForList("SELECT * FROM AUD_METODOCONTROL ORDER BY FECHA DESC");
    }

    @GetMapping("/especieUbicacion")
    public List<Map<String, Object>> getAuditoriaEspecieUbicacion() {
        return jdbcTemplate.queryForList("SELECT * FROM AUD_ESPECIE_UBICACION ORDER BY FECHA DESC");
    }

    @GetMapping("/especieImpacto")
    public List<Map<String, Object>> getAuditoriaEspecieImpacto() {
        return jdbcTemplate.queryForList("SELECT * FROM AUD_ESPECIE_IMPACTO ORDER BY FECHA DESC");
    }

    @GetMapping("/especieMetodoControl")
    public List<Map<String, Object>> getAuditoriaEspecieMetodoControl() {
        return jdbcTemplate.queryForList("SELECT * FROM AUD_ESPECIE_METODOCONTROL ORDER BY FECHA DESC");
    }

    @GetMapping("/todas")
    public Map<String, List<Map<String, Object>>> getTodasAuditorias() {
        return Map.of(
            "especie", getAuditoriaEspecie(),
            "ubicacion", getAuditoriaUbicacion(),
            "impacto", getAuditoriaImpacto(),
            "metodoControl", getAuditoriaMetodoControl(),
            "especieUbicacion", getAuditoriaEspecieUbicacion(),
            "especieImpacto", getAuditoriaEspecieImpacto(),
            "especieMetodoControl", getAuditoriaEspecieMetodoControl()
        );
    }
}