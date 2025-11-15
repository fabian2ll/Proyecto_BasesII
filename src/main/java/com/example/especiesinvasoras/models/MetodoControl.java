package com.example.especiesinvasoras.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;

@Entity
@Table(name = "METODOCONTROL")
public class MetodoControl {

    @Id
    @SequenceGenerator(name = "metodocontrol_seq", sequenceName = "METODOCONTROL_SEQ", allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "metodocontrol_seq")
    @Column(name = "ID_METODO")
    private Integer idMetodo;

    @Column(name = "NOMBRE_METODO", nullable = false)
    private String nombreMetodo;

    @Column(name = "DESCRIPCION")
    private String descripcion;

    // Getters and Setters

    public Integer getIdMetodo() {
        return idMetodo;
    }

    public void setIdMetodo(Integer idMetodo) {
        this.idMetodo = idMetodo;
    }

    public String getNombreMetodo() {
        return nombreMetodo;
    }

    public void setNombreMetodo(String nombreMetodo) {
        this.nombreMetodo = nombreMetodo;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }
}