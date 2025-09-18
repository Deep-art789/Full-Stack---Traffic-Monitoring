package com.example.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.springapp.model.Sensor;
import com.example.springapp.repository.Sensorrepository;

@Service
public class Sensorservice {
    private final Sensorrepository repo;

    public Sensorservice(Sensorrepository repo) {
        this.repo = repo;
    }
    
    public List<Sensor> getAllSensors() {
        return repo.findAll();
    }
    
    public Optional<Sensor> getSensorById(Long id) {
        return repo.findById(id);
    }
    
    public Sensor createSensor(Sensor sensor) {
        return repo.save(sensor);
    }
    
    public Sensor updateSensor(Sensor sensor) {
        return repo.save(sensor);
    }
    
    public void deleteSensor(Long id) {
        repo.deleteById(id);
    }
}