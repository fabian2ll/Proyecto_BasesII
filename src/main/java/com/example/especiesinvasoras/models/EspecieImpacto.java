package com.example.especiesinvasoras.models;

import jakarta.persistence.*;

@Entity
@Table(name = "ESPECIE_IMPACTO")
public class EspecieImpacto {
    
    @EmbeddedId
    private EspecieImpactoId id;
    
    @Column(name = "SEVERIDAD")
    private String severidad;
    
    // Constructors
    public EspecieImpacto() {}
    
    public EspecieImpacto(EspecieImpactoId id, String severidad) {
        this.id = id;
        this.severidad = severidad;
    }
    
    // Getters and Setters
    public EspecieImpactoId getId() {
        return id;
    }
    
    public void setId(EspecieImpactoId id) {
        this.id = id;
    }
    
    public String getSeveridad() {
        return severidad;
    }
    
    public void setSeveridad(String severidad) {
        this.severidad = severidad;
    }
    
    // Helper methods
    public int getIdEspecie() {
        return id != null ? id.getIdEspecie() : 0;
    }
    
    public int getIdImpacto() {
        return id != null ? id.getIdImpacto() : 0;
    }
}