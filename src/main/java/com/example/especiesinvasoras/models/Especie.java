package com.example.especiesinvasoras.models;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Column;
import jakarta.persistence.SequenceGenerator;

@Entity
public class Especie {

    @Id
    @SequenceGenerator(name = "especie_seq", sequenceName = "ESPECIE_SEQ", allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "especie_seq")
    @Column(name = "ID_ESPECIE")
    private Integer idEspecie;

    @Column(name = "NOMBRE_CIENTIFICO", nullable = false, length = 150)
    private String nombreCientifico;

    @Column(name = "NOMBRE_COMUN", length = 150)
    private String nombreComun;

    @Column(name = "TIPO", nullable = false, length = 100)
    private String tipo;

    // Getters and Setters

    public Integer getIdEspecie() {
        return idEspecie;
    }

    public void setIdEspecie(Integer idEspecie) {
        this.idEspecie = idEspecie;
    }

    public String getNombreCientifico() {
        return nombreCientifico;
    }

    public void setNombreCientifico(String nombreCientifico) {
        this.nombreCientifico = nombreCientifico;
    }

    public String getNombreComun() {
        return nombreComun;
    }

    public void setNombreComun(String nombreComun) {
        this.nombreComun = nombreComun;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }
}