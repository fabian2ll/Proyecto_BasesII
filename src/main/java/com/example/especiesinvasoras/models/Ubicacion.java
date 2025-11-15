package com.example.especiesinvasoras.models;

import jakarta.persistence.*;
import jakarta.persistence.SequenceGenerator;

@Entity
public class Ubicacion {

    @Id
    @SequenceGenerator(name = "ubicacion_seq", sequenceName = "UBICACION_SEQ", allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "ubicacion_seq")
    @Column(name = "ID_UBICACION")
    private Integer id_ubicacion;

    @Column(name = "NOMBRE_UBICACION")
    private String nombre_ubicacion;
    
    @Column(name = "REGION")
    private String region;
    
    @Column(name = "CLIMA")
    private String clima;

    // Getters and Setters

    public Integer getId_ubicacion() {
        return id_ubicacion;
    }

    public void setId_ubicacion(Integer id_ubicacion) {
        this.id_ubicacion = id_ubicacion;
    }

    public String getNombre_ubicacion() {
        return nombre_ubicacion;
    }

    public void setNombre_ubicacion(String nombre_ubicacion) {
        this.nombre_ubicacion = nombre_ubicacion;
    }

    public String getRegion() {
        return region;
    }

    public void setRegion(String region) {
        this.region = region;
    }

    public String getClima() {
        return clima;
    }

    public void setClima(String clima) {
        this.clima = clima;
    }
}