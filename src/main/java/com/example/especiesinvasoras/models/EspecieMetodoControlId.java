package com.example.especiesinvasoras.models;
import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class EspecieMetodoControlId implements Serializable {
    private int idEspecie;
    private int idMetodo;

    public EspecieMetodoControlId() {}

    public EspecieMetodoControlId(int idEspecie, int idMetodo) {
        this.idEspecie = idEspecie;
        this.idMetodo = idMetodo;
    }

    public int getIdEspecie() {
        return idEspecie;
    }

    public void setIdEspecie(int idEspecie) {
        this.idEspecie = idEspecie;
    }

    public int getIdMetodo() {
        return idMetodo;
    }

    public void setIdMetodo(int idMetodo) {
        this.idMetodo = idMetodo;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        EspecieMetodoControlId that = (EspecieMetodoControlId) o;
        return idEspecie == that.idEspecie && idMetodo == that.idMetodo;       
    }
    
    @Override
    public int hashCode() {
        return Objects.hash(idEspecie, idMetodo);
    }
}