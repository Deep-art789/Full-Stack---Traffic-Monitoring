package com.example.springapp.controller;

import com.example.springapp.model.Sensor;
import com.example.springapp.service.Sensorservice;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sensor")
public class Sensorcontroller {
    private final Sensorservice service;

    public Sensorcontroller(Sensorservice service) {
        this.service = service;
    }

    @GetMapping
    public List<Sensor> getAllSensors() {
        return service.getAllSensors();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Sensor> getSensorById(@PathVariable Long id) {
        return service.getSensorById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Sensor createSensor(@RequestBody Sensor sensor) {
        return service.createSensor(sensor);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Sensor> updateSensor(@PathVariable Long id, @RequestBody Sensor sensor) {
        sensor.setSensorId(id);
        return ResponseEntity.ok(service.updateSensor(sensor));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSensor(@PathVariable Long id) {
        service.deleteSensor(id);
        return ResponseEntity.noContent().build();
    }
}