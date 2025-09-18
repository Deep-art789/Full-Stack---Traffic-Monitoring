package com.example.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.springapp.model.Alert;
import com.example.springapp.repository.Alertrepository;

@Service
public class Alertservice {
    private final Alertrepository repo;

    public Alertservice(Alertrepository repo) {
        this.repo = repo;
    }
    
    public List<Alert> getAllAlerts() {
        return repo.findAll();
    }
    
    public Optional<Alert> getAlertById(Long id) {
        return repo.findById(id);
    }
    
    public Alert createAlert(Alert alert) {
        return repo.save(alert);
    }
    
    public Alert updateAlert(Alert alert) {
        return repo.save(alert);
    }
    
    public void deleteAlert(Long id) {
        repo.deleteById(id);
    }
    
}