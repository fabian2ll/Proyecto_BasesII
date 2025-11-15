package com.example.especiesinvasoras.models;
import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class EspecieImpactoId implements Serializable {
    private int idEspecie;
    private int idImpacto;

    public EspecieImpactoId() {}

    public EspecieImpactoId(int idEspecie, int idImpacto) {
        this.idEspecie = idEspecie;
        this.idImpacto = idImpacto;
    }

    public int getIdEspecie() {
        return idEspecie;
    }

    public void setIdEspecie(int idEspecie) {
        this.idEspecie = idEspecie;
    }

    public int getIdImpacto() {
        return idImpacto;
    }

    public void setIdImpacto(int idImpacto) {
        this.idImpacto = idImpacto;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        EspecieImpactoId that = (EspecieImpactoId) o;
        return idEspecie == that.idEspecie && idImpacto == that.idImpacto;     
    }

    @Override
    public int hashCode() {
        return Objects.hash(idEspecie, idImpacto);
    }
}