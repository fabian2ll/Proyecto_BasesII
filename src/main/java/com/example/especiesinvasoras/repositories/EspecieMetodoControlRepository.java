package com.example.especiesinvasoras.repositories;

import com.example.especiesinvasoras.models.EspecieMetodoControl;
import com.example.especiesinvasoras.models.EspecieMetodoControlId;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EspecieMetodoControlRepository extends JpaRepository<EspecieMetodoControl, EspecieMetodoControlId > {
}