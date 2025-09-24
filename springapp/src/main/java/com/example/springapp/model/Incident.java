package com.example.springapp.model;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
@Entity
@Table(name = "incidents")
@JsonIgnoreProperties(ignoreUnknown = true)
public class Incident {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "incident_id")
    private Long incidentId;

    @NotBlank(message = "Type is required")
    @Size(min = 2, max = 100, message = "Type must be between 2 and 100 characters")
    @Column(nullable = false)
    private String type;

    @NotBlank(message = "Description is required")
    @Size(min = 10, max = 1000, message = "Description must be between 10 and 1000 characters")
    @Column(nullable = false, length = 1000)
    private String description;

    @Size(max = 50, message = "Severity must not exceed 50 characters")
    @Column(nullable = false)
    private String severity = "Medium";

    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    @Column(nullable = false)
    private LocalDateTime timestamp;

    @Size(max = 50, message = "Status must not exceed 50 characters")
    @Column(nullable = false)
    private String status = "Active";

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "location_id")
    private Location location;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reported_by")
    private User reportedBy;

    // Alternative fields for manual entry
    @Size(max = 255, message = "Location name must not exceed 255 characters")
    @Column(name = "location_name")
    private String locationName;

    @Size(max = 255, message = "Reporter name must not exceed 255 characters")
    @Column(name = "reporter_name")
    private String reporterName;

    // Utility method to get display location
    public String getDisplayLocation() {
        if (locationName != null && !locationName.trim().isEmpty()) {
            return locationName;
        }
        return location != null ? location.getName() : "N/A";
    }

    // Utility method to get display reporter
    public String getDisplayReporter() {
        if (reporterName != null && !reporterName.trim().isEmpty()) {
            return reporterName;
        }
        return reportedBy != null ? reportedBy.getName() : "N/A";
    }

    // Pre-persist callback to set timestamp
    @PrePersist
    protected void onCreate() {
        if (timestamp == null) {
            timestamp = LocalDateTime.now();
        }
        if (status == null) {
            status = "Active";
        }
        if (severity == null) {
            severity = "Medium";
        }
    }

    // Pre-update callback
    @PreUpdate
    protected void onUpdate() {
        // Update timestamp when modified
        timestamp = LocalDateTime.now();
    }
}