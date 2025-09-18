package com.example.springapp.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import lombok.Data;

@Data
@Entity
public class Sensor {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long sensorId;
    private String type;
    private String status;
    private String installationDate;
    private String lastMaintenanceDate;
    
    @ManyToOne
    @JoinColumn(name = "location_id")
    private Location location;
}