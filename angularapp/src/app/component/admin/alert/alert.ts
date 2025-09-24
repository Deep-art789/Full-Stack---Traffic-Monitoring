import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Alert } from '../../../model/alert/alert';
import { AlertService } from '../../../service/alert';
import { Location } from '../../../model/location/location';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.html',
  styleUrls: ['./alert.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class AlertComponent implements OnInit {
  searchTerm = '';
  selectedAlert: Alert | null = null;
  loading = false;
  error: string | null = null;

  editing = false;

  editAlert: Partial<Alert> = {};

  alerts: Alert[] = [];

  showAddModal = false;
  newAlert: Partial<Alert> = {
    type: '',
    message: '',
    severity: 'Low',
    isActive: true,
    location: undefined,
    triggeredByIncident: null
  };
  newLocationName = '';

  constructor(private alertService: AlertService) {}

  ngOnInit(): void {
    this.loadAlerts();
  }

  loadAlerts(): void {
    this.loading = true;
    this.error = null;
    this.alertService.getAlerts().subscribe({
      next: (alerts: Alert[]) => {
        this.alerts = alerts.map(alert => ({
          ...alert,
          timestamp: new Date(alert.timestamp)
        }));
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading alerts:', error);
        this.error = 'Failed to load alerts';
        this.loading = false;
      }
    });
  }

  get filteredAlerts() {
    return this.alerts.filter(alert =>
      alert.alertId.toString().includes(this.searchTerm) ||
      alert.type.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      alert.message.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      alert.timestamp.toLocaleString().toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  viewDetails(alert: Alert) {
    this.selectedAlert = alert;
    this.editing = false;
  }

  closeDetails() {
    this.selectedAlert = null;
    this.editing = false;
    this.editAlert = {};
  }

  acknowledgeAlert(alertId: number) {
    this.alertService.acknowledgeAlert(alertId).subscribe({
      next: (updatedAlert: Alert) => {
        const index = this.alerts.findIndex(a => a.alertId === alertId);
        if (index !== -1) {
          this.alerts[index] = updatedAlert;
          this.loadAlerts(); // Refresh the list
        }
      },
      error: (error) => {
        console.error('Error acknowledging alert:', error);
        this.error = 'Failed to acknowledge alert';
      }
    });
  }

  resolveAlert(alertId: number) {
    this.alertService.resolveAlert(alertId).subscribe({
      next: (updatedAlert: Alert) => {
        const index = this.alerts.findIndex(a => a.alertId === alertId);
        if (index !== -1) {
          this.alerts[index] = updatedAlert;
          this.loadAlerts(); // Refresh the list
        }
      },
      error: (error) => {
        console.error('Error resolving alert:', error);
        this.error = 'Failed to resolve alert';
      }
    });
  }

  markFalsePositive(alertId: number) {
    this.alertService.markFalsePositive(alertId).subscribe({
      next: (updatedAlert: Alert) => {
        const index = this.alerts.findIndex(a => a.alertId === alertId);
        if (index !== -1) {
          this.alerts[index] = updatedAlert;
          this.loadAlerts(); // Refresh the list
        }
      },
      error: (error) => {
        console.error('Error marking false positive:', error);
        this.error = 'Failed to mark as false positive';
      }
    });
  }

  startEdit(alert: Alert): void {
    this.selectedAlert = alert;
    this.editing = true;
    this.editAlert = { ...alert };
  }

  saveEdit(): void {
    if (this.selectedAlert && this.editAlert.alertId) {
      this.alertService.updateAlert(this.editAlert.alertId, this.editAlert).subscribe({
        next: (updatedAlert: Alert) => {
          const index = this.alerts.findIndex(a => a.alertId === updatedAlert.alertId);
          if (index !== -1) {
            this.alerts[index] = updatedAlert;
          }
          this.closeDetails();
        },
        error: (error) => {
          console.error('Error updating alert:', error);
          this.error = 'Failed to update alert';
        }
      });
    }
  }
  openAddModal(): void {
    this.showAddModal = true;
    this.newAlert = {
      type: '',
      message: '',
      severity: 'Low',
      isActive: true,
      location: undefined,
      triggeredByIncident: null
    };
    this.newLocationName = '';
  }

  closeAddModal(): void {
    this.showAddModal = false;
  }

  saveAlert(): void {
    console.log('saveAlert called', this.newAlert, this.newLocationName);
    if (this.newAlert.type && this.newAlert.message && this.newLocationName.trim()) {
      const location: Location = {
        locationId: 0,
        name: this.newLocationName.trim(),
        roadName: '',
        latitude: null,
        longitude: null,
        description: ''
      };
      const alertToCreate: Alert = {
        ...this.newAlert as Alert,
        timestamp: new Date(),
        alertId: 0,
        location: location
      };
      console.log('Sending alertToCreate:', alertToCreate);
      this.alertService.createAlert(alertToCreate).subscribe({
        next: (savedAlert: Alert) => {
          console.log('Alert saved:', savedAlert);
          this.closeAddModal();
          this.loadAlerts();
          this.error = null;
        },
        error: (error) => {
          console.error('Error creating alert:', error);
          this.error = 'Failed to create alert: ' + (error.message || error.error || 'Unknown error');
        }
      });
    } else {
      this.error = 'Please fill in all required fields, including location name.';
    }
  }

  removeAlert(alert: Alert): void {
    if (confirm(`Are you sure you want to remove alert ${alert.alertId}?`)) {
      this.alertService.deleteAlert(alert.alertId).subscribe({
        next: () => {
          this.alerts = this.alerts.filter(a => a.alertId !== alert.alertId);
          if (this.selectedAlert?.alertId === alert.alertId) {
            this.selectedAlert = null;
          }
        },
        error: (error) => {
          console.error('Error deleting alert:', error);
          this.error = 'Failed to delete alert';
        }
      });
    }
  }

  // Helper methods for display
  getLocationDisplay(location: Location | string | undefined): string {
    if (!location) return 'N/A';
    if (typeof location === 'string') {
      return location;
    }
    return location.name || 'N/A';
  }

  getIncidentLocationDisplay(location: Location | string | undefined): string {
    if (!location) return 'N/A';
    if (typeof location === 'string') {
      return location;
    }
    return location.name || 'N/A';
  }

  getIncidentReporterDisplay(reportedBy: any): string {
    if (!reportedBy) return 'N/A';
    if (typeof reportedBy === 'string') {
      return reportedBy;
    }
    return reportedBy.name || 'N/A';
  }
}
