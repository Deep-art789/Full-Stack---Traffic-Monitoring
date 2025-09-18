package com.example.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.springapp.model.Vehicle;
import com.example.springapp.repository.Vehiclerepository;

@Service
public class Vehicleservice {
    private final Vehiclerepository repo;

    public Vehicleservice(Vehiclerepository repo) {
        this.repo = repo;
    }
    
    public List<Vehicle> getAllVehicles() {
        return repo.findAll();
    }
    
    public Optional<Vehicle> getVehicleById(Long id) {
        return repo.findById(id);
    }
    
    public Vehicle createVehicle(Vehicle vehicle) {
        return repo.save(vehicle);
    }
    
    public Vehicle updateVehicle(Vehicle vehicle) {
        return repo.save(vehicle);
    }
    
    public void deleteVehicle(Long id) {
        repo.deleteById(id);
    }
}