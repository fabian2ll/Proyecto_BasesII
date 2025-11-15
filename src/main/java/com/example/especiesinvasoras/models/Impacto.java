package com.example.especiesinvasoras.models;

import jakarta.persistence.*;
import jakarta.persistence.SequenceGenerator;

@Entity
@Table(name = "IMPACTO")
public class Impacto {

    @Id
    @SequenceGenerator(name = "impacto_seq", sequenceName = "IMPACTO_SEQ", allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "impacto_seq")
    @Column(name = "ID_IMPACTO")
    private Integer id_impacto;
    
    @Column(name = "DESCRIPCION")
    private String descripcion;
    
    @Column(name = "CATEGORIA")
    private String categoria;

    public Integer getId_impacto() {
        return id_impacto;
    }

    public void setId_impacto(Integer id_impacto) {
        this.id_impacto = id_impacto;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }
}