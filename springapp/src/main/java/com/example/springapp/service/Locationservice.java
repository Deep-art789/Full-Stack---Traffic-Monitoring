package com.example.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.springapp.model.Location;
import com.example.springapp.repository.Locationrepository;

@Service
public class Locationservice {
    private final Locationrepository repo;

    public Locationservice(Locationrepository repo) {
        this.repo = repo;
    }
    
    public List<Location> getAllLocations() {
        return repo.findAll();
    }
    
    public Optional<Location> getLocationById(Long id) {
        return repo.findById(id);
    }
    
    public Location createLocation(Location location) {
        return repo.save(location);
    }
    
    public Location updateLocation(Location location) {
        return repo.save(location);
    }
    
    public void deleteLocation(Long id) {
        repo.deleteById(id);
    }
}