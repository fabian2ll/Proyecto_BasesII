package com.example.especiesinvasoras.models;

import jakarta.persistence.*;

@Entity
@Table(name = "ESPECIE_METODOCONTROL")
public class EspecieMetodoControl {
    
    @EmbeddedId
    private EspecieMetodoControlId id;
    
    @Column(name = "EFECTIVIDAD")
    private String efectividad;
    
    // Constructors
    public EspecieMetodoControl() {}
    
    public EspecieMetodoControl(EspecieMetodoControlId id, String efectividad) {
        this.id = id;
        this.efectividad = efectividad;
    }
    
    // Getters and Setters
    public EspecieMetodoControlId getId() {
        return id;
    }
    
    public void setId(EspecieMetodoControlId id) {
        this.id = id;
    }
    
    public String getEfectividad() {
        return efectividad;
    }
    
    public void setEfectividad(String efectividad) {
        this.efectividad = efectividad;
    }
    
    // Helper methods
    public int getIdEspecie() {
        return id != null ? id.getIdEspecie() : 0;
    }
    
    public int getIdMetodo() {
        return id != null ? id.getIdMetodo() : 0;
    }
}