package com.example.especiesinvasoras.models;

import jakarta.persistence.*;
import java.util.Date;


@Entity
@Table(name = "ESPECIE_UBICACION")
public class EspecieUbicacion {
    
    @EmbeddedId
    private EspecieUbicacionId id;
    
    @Column(name = "FECHA_REGISTRO")
    @Temporal(TemporalType.DATE)
    private Date fechaRegistro;
    
    @Column(name = "ABUNDANCIA")
    private String abundancia;
    
    // Constructors
    public EspecieUbicacion() {}
    
    public EspecieUbicacion(EspecieUbicacionId id, Date fechaRegistro, String abundancia) {
        this.id = id;
        this.fechaRegistro = fechaRegistro;
        this.abundancia = abundancia;
    }
    
    // Getters and Setters
    public EspecieUbicacionId getId() {
        return id;
    }
    
    public void setId(EspecieUbicacionId id) {
        this.id = id;
    }
    
    public Date getFechaRegistro() {
        return fechaRegistro;
    }
    
    public void setFechaRegistro(Date fechaRegistro) {
        this.fechaRegistro = fechaRegistro;
    }
    
    public String getAbundancia() {
        return abundancia;
    }
    
    public void setAbundancia(String abundancia) {
        this.abundancia = abundancia;
    }
    
    // Helper methods
    public int getIdEspecie() {
        return id != null ? id.getIdEspecie() : 0;
    }
    
    public int getIdUbicacion() {
        return id != null ? id.getIdUbicacion() : 0;
    }
}