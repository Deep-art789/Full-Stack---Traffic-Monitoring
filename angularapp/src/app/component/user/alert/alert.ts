import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Alert } from '../../../model/alert/alert';
import { Location } from '../../../model/location/location';
import { AlertService } from '../../../service/alert';

@Component({
  selector: 'app-user-alert',
  templateUrl: './alert.html',
  styleUrls: ['./alert.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe]
})
export class AlertComponent implements OnInit {
  alertTypes = ['Accident', 'Road Closure', 'Debris', 'Hazard', 'Other'];
  severities = ['High', 'Medium', 'Low'];
  filter = { type: '', severity: '', timeframe: '1h', active: true };
  selectedAlert: Alert | null = null;
  loading = false;
  error: string | null = null;
  alerts: Alert[] = [];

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
      error: (err) => {
        console.error('Error loading alerts:', err);
        this.error = 'Failed to load alerts';
        this.loading = false;
      }
    });
  }

  get filteredAlerts() {
    return this.alerts.filter(alert => {
      const matchType = !this.filter.type || alert.type === this.filter.type;
      const matchSeverity = !this.filter.severity || alert.severity === this.filter.severity;
      const matchActive = this.filter.active === undefined || alert.isActive === this.filter.active;
      let matchTime = true;
      const now = new Date().getTime();
      const alertTime = alert.timestamp.getTime();
      if (this.filter.timeframe === '1h') {
        matchTime = (now - alertTime) <= 3600000;
      } else if (this.filter.timeframe === '24h') {
        matchTime = (now - alertTime) <= 86400000;
      }
      return matchType && matchSeverity && matchActive && matchTime;
    });
  }

  selectAlert(alert: Alert) {
    this.selectedAlert = alert;
  }
}
