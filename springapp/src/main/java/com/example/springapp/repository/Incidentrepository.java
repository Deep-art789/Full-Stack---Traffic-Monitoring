package com.example.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.springapp.model.Incident;

@Repository
public interface Incidentrepository extends JpaRepository<Incident, Long> {
}