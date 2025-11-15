package com.example.especiesinvasoras.models;
import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class EspecieUbicacionId implements Serializable {
    private int idEspecie;
    private int idUbicacion;

    public EspecieUbicacionId() {}

    public EspecieUbicacionId(int idEspecie, int idUbicacion) {
        this.idEspecie = idEspecie;
        this.idUbicacion = idUbicacion;
    }

    public int getIdEspecie() {
        return idEspecie;
    }

    public void setIdEspecie(int idEspecie) {
        this.idEspecie = idEspecie;
    }

    public int getIdUbicacion() {
        return idUbicacion;
    }

    public void setIdUbicacion(int idUbicacion) {
        this.idUbicacion = idUbicacion;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        EspecieUbicacionId that = (EspecieUbicacionId) o;
        return idEspecie == that.idEspecie && idUbicacion == that.idUbicacion; 
    }

    @Override
    public int hashCode() {
        return Objects.hash(idEspecie, idUbicacion);
    }
}