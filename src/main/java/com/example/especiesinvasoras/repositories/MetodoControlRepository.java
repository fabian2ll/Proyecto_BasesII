package com.example.especiesinvasoras.repositories;

import com.example.especiesinvasoras.models.MetodoControl;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MetodoControlRepository extends JpaRepository<MetodoControl, Integer> {
}