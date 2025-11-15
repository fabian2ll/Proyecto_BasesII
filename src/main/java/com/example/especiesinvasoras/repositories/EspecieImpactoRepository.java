package com.example.especiesinvasoras.repositories;

import com.example.especiesinvasoras.models.EspecieImpacto;
import com.example.especiesinvasoras.models.EspecieImpactoId;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EspecieImpactoRepository extends JpaRepository<EspecieImpacto, EspecieImpactoId> {
}