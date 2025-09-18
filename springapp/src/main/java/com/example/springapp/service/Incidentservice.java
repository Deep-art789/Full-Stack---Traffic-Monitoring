package com.example.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.springapp.model.Incident;
import com.example.springapp.repository.Incidentrepository;

@Service
public class Incidentservice {
    private final Incidentrepository repo;

    public Incidentservice(Incidentrepository repo) {
        this.repo = repo;
    }
    
    public List<Incident> getAllIncidents() {
        return repo.findAll();
    }
    
    public Optional<Incident> getIncidentById(Long id) {
        return repo.findById(id);
    }
    
    public Incident createIncident(Incident incident) {
        return repo.save(incident);
    }
    
    public Incident updateIncident(Incident incident) {
        return repo.save(incident);
    }
    
    public void deleteIncident(Long id) {
        repo.deleteById(id);
    }
   
}