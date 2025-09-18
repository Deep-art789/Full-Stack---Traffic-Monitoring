package com.example.springapp.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import com.example.springapp.model.Location;
import com.example.springapp.model.User;
import java.time.LocalDateTime;
import lombok.Data;

@Data
@Entity
public class Incident {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long incidentId;
    private String type;
    private String description;
    private String severity;
    private LocalDateTime timestamp;
    private String status;
    
    @ManyToOne
    @JoinColumn(name = "location_id", referencedColumnName = "locationId")
    private Location location;
    
    @ManyToOne
    @JoinColumn(name = "reported_by", referencedColumnName = "userid")
    private User reportedBy;
}