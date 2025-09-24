import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Incident } from '../../../model/incident/incident';
import { Location } from '../../../model/location/location';
import { User } from '../../../model/user/user';
import { IncidentService } from '../../../service/incident';
import { LocationService } from '../../../service/location';
import { UserService } from '../../../service/user';

@Component({
  selector: 'app-incident',
  templateUrl: './incident.html',
  styleUrls: ['./incident.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class IncidentComponent implements OnInit {
  searchTerm = '';
  selectedIncident: Incident | null = null;
  loading = false;
  error: string | null = null;
  editing = false;
  showAddModal = false;
  editIncident: Partial<Incident> & { reportedBy?: User | string | null; selectedLocation?: Location | string | null } = {};
  newIncident: Partial<Incident> & { reportedBy?: string; location?: string } = {
    type: '',
    description: '',
    severity: 'Medium',
    status: 'Active',
    location: '',
    reportedBy: ''
  };
  incidents: Incident[] = [];
  locations: Location[] = [];
  users: User[] = [];

  constructor(
    private incidentService: IncidentService,
    private locationService: LocationService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadIncidents();
    this.loadLocations();
    this.loadUsers();
  }

  loadLocations(): void {
    this.locationService.getLocations().subscribe({
      next: (locations: Location[]) => {
        this.locations = locations;
      },
      error: (err: any) => {
        console.error('Error loading locations:', err);
        this.error = 'Failed to load locations';
      }
    });
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (users: User[]) => {
        this.users = users;
      },
      error: (err: any) => {
        console.error('Error loading users:', err);
        this.error = 'Failed to load users';
      }
    });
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
      error: (error) => {
        console.error('Error loading incidents:', error);
        this.error = 'Failed to load incidents';
        this.loading = false;
      }
    });
  }

  get filteredIncidents() {
    return this.incidents.filter(incident =>
      incident.incidentId.toString().includes(this.searchTerm) ||
      incident.type.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      incident.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      ((incident.location as any)?.name || '').toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  viewDetails(incident: Incident): void {
    this.selectedIncident = incident;
    this.editing = false;
  }

  closeDetails(): void {
    this.selectedIncident = null;
    this.editing = false;
    this.editIncident = {};
  }

  openAddModal(): void {
    this.showAddModal = true;
    this.error = null;
  }

  closeAddModal(): void {
    this.showAddModal = false;
    this.error = null;
    // Reset form
    this.newIncident = {
      type: '',
      description: '',
      severity: 'Medium',
      status: 'Active',
      location: '',
      reportedBy: ''
    };
  }

  getLocationDisplay(location: Location | string): string {
    if (typeof location === 'string') {
      return location;
    }
    return location?.name || 'N/A';
  }

  getReportedByDisplay(reportedBy: User | string | undefined): string {
    if (typeof reportedBy === 'string') {
      return reportedBy;
    }
    return reportedBy?.name || 'N/A';
  }

  startEdit(incident: Incident): void {
    this.selectedIncident = incident;
    this.editing = true;
    this.editIncident = { ...incident, selectedLocation: incident.location, reportedBy: incident.reportedBy };
  }

  saveEdit(): void {
    if (this.selectedIncident && this.editIncident.incidentId) {
      const updated = { ...this.editIncident, location: this.editIncident.selectedLocation || this.selectedIncident.location, reportedBy: this.editIncident.reportedBy || this.selectedIncident.reportedBy } as Incident;
      this.incidentService.updateIncident(this.editIncident.incidentId, updated).subscribe({
        next: (updatedIncident: Incident) => {
          const index = this.incidents.findIndex(i => i.incidentId === updatedIncident.incidentId);
          if (index !== -1) {
            this.incidents[index] = { ...updatedIncident, timestamp: new Date(updatedIncident.timestamp) };
          }
          this.closeDetails();
        },
        error: (error) => {
          console.error('Error updating incident:', error);
          this.error = 'Failed to update incident';
        }
      });
    }
  }

  removeIncident(id: number): void {
    this.incidentService.deleteIncident(id).subscribe({
      next: () => {
        this.incidents = this.incidents.filter(i => i.incidentId !== id);
        if (this.selectedIncident?.incidentId === id) {
          this.closeDetails();
        }
      },
      error: (error) => {
        console.error('Error deleting incident:', error);
        this.error = 'Failed to delete incident';
      }
    });
  }

  addIncident(): void {
    if (this.newIncident.type && this.newIncident.description && this.newIncident.location && this.newIncident.reportedBy) {
      const incidentToCreate: Incident = {
        incidentId: 0,
        type: this.newIncident.type,
        description: this.newIncident.description,
        severity: this.newIncident.severity || 'Medium',
        status: this.newIncident.status || 'Active',
        location: this.newIncident.location,
        timestamp: new Date(),
        reportedBy: this.newIncident.reportedBy
      };

      // Convert Date to ISO string for backend compatibility
      const incidentData = {
        ...incidentToCreate,
        timestamp: incidentToCreate.timestamp.toISOString()
      };

      this.incidentService.createIncident(incidentData as any).subscribe({
        next: (createdIncident: Incident) => {
          this.incidents.push({ ...createdIncident, timestamp: new Date(createdIncident.timestamp) });
          this.closeAddModal();
        },
        error: (error) => {
          console.error('Error creating incident:', error);
          this.error = 'Failed to create incident: ' + (error.error?.message || error.message || 'Unknown error');
        }
      });
    } else {
      this.error = 'Please fill in all required fields (Type, Description, Location, and Reported By)';
    }
  }

  resolveIncident(incident: Incident): void {
    if (incident.incidentId) {
      this.incidentService.updateIncident(incident.incidentId, { ...incident, status: 'Resolved' }).subscribe({
        next: (updatedIncident: Incident) => {
          const index = this.incidents.findIndex(i => i.incidentId === updatedIncident.incidentId);
          if (index !== -1) {
            this.incidents[index] = { ...updatedIncident, timestamp: new Date(updatedIncident.timestamp) };
          }
          if (this.selectedIncident?.incidentId === updatedIncident.incidentId) {
            this.selectedIncident = updatedIncident;
          }
          this.error = null;
        },
        error: (error) => {
          console.error('Error resolving incident:', error);
          this.error = 'Failed to resolve incident';
        }
      });
    }
  }
}