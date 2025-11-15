package com.example.especiesinvasoras.repositories;

import com.example.especiesinvasoras.models.Impacto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ImpactoRepository extends JpaRepository<Impacto, Integer> {
}