import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { UserService } from '../../../service/user';
import { IncidentService } from '../../../service/incident';
import { Incident } from '../../../model/incident/incident';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  providers: [UserService, IncidentService],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  userName = 'John Doe';
  userInitials = 'JD';
  totalIncidents = 0;
  activeAlerts = 0;
  totalVehicles = 0;
  totalLocations = 0;

  incidents: Incident[] = [];
  loading = false;
  showAlert = true;

  constructor(
    private userService: UserService,
    private incidentService: IncidentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUserData();
    this.loadDashboardData();
  }

  private loadUserData(): void {
    this.userName = this.userService.getUserName();
    this.userInitials = this.userService.getUserInitials();
  }

  private loadDashboardData(): void {
    this.loading = true;
    this.incidentService.getDashboardData().subscribe({
      next: data => {
        this.totalIncidents = data.totalIncidents;
        this.activeAlerts = data.activeAlerts;
        this.totalVehicles = data.totalVehicles;
        this.totalLocations = data.totalLocations;
        this.incidents = data.recentIncidents;
        this.loading = false;
      },
      error: error => {
        console.error('Dashboard load error:', error);
        this.loading = false;
      }
    });
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'active': return 'status-active';
      case 'pending': return 'status-pending';
      case 'closed': return 'status-closed';
      default: return '';
    }
  }

  viewIncident(id: number): void { this.router.navigate(['/user/incident', id]); }
  dismissAlert(): void { this.showAlert = false; }
  logout(): void { this.userService.logout(); this.router.navigate(['/']); }
}
