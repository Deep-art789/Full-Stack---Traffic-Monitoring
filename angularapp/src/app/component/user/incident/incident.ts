import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Incident } from '../../../model/incident/incident';
import { Location } from '../../../model/location/location';
import { IncidentService } from '../../../service/incident';

@Component({
  selector: 'app-user-incident',
  templateUrl: './incident.html',
  styleUrls: ['./incident.css'],
  standalone: true,
  imports: [CommonModule]
})
export class IncidentComponent implements OnInit {
  incidents: Incident[] = [];
  selectedIncident: Incident | null = null;
  loading = false;
  error: string | null = null;

  constructor(private incidentService: IncidentService) {}

  ngOnInit(): void {
    this.loadIncidents();
  }

  loadIncidents(): void {
    this.loading = true;
    this.error = null;
    this.incidentService.getIncidents().subscribe({
      next: (incidents: Incident[]) => {
        this.incidents = incidents.map(incident => ({
          ...incident,
          timestamp: new Date(incident.timestamp)
        }));
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error loading incidents:', err);
        this.error = 'Failed to load incidents';
        this.loading = false;
      }
    });
  }

  selectIncident(incident: Incident) {
    this.selectedIncident = incident;
  }

  getIcon(type: string): string {
    switch (type) {
      case 'Accident': return '🚧';
      case 'Road Closure': return '🚫';
      default: return '⚠️';
    }
  }

  getDisplayReporter(incident: Incident): string {
    if (incident.reporterName && incident.reporterName.trim()) {
      return incident.reporterName;
    }
    if (typeof incident.reportedBy === 'object' && incident.reportedBy?.name) {
      return incident.reportedBy.name;
    }
    if (typeof incident.reportedBy === 'string') {
      return incident.reportedBy;
    }
    return 'N/A';
  }

  getDisplayLocation(incident: Incident): string {
    if (incident.locationName && incident.locationName.trim()) {
      return incident.locationName;
    }
    if (typeof incident.location === 'object' && incident.location?.name) {
      return incident.location.name;
    }
    if (typeof incident.location === 'string') {
      return incident.location;
    }
    return 'N/A';
  }
}
