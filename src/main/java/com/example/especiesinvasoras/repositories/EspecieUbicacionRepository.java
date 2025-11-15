package com.example.especiesinvasoras.repositories;

import com.example.especiesinvasoras.models.EspecieUbicacion;
import com.example.especiesinvasoras.models.EspecieUbicacionId;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EspecieUbicacionRepository extends JpaRepository<EspecieUbicacion, EspecieUbicacionId> {
}