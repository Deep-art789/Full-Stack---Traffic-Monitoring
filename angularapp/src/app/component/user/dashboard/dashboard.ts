import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { UserService } from '../../../service/user';
import { IncidentService } from '../../../service/incident';
import { Incident } from '../../../model/incident/incident';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  providers: [UserService, IncidentService],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  userName: string = 'John Doe'; // Replace with actual user data from service
  userInitials: string = 'JD'; // Replace with actual user initials
  totalIncidents: number = 0;
  activeAlerts: number = 0;
  totalVehicles: number = 0;
  totalLocations: number = 0;

  incidents: Incident[] = []; // Array to hold recent incidents
  loading: boolean = false;
  showAlert: boolean = true; // Toggle for sample alert
  noData: boolean = false; // Flag for no incidents message

  constructor(
    private userService: UserService,
    private incidentService: IncidentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUserData();
    this.loadDashboardData();
  }

  // Load user data (e.g., from authentication service)
  private loadUserData(): void {
    // Get user data from service
    this.userName = this.userService.getUserName();
    this.userInitials = this.userService.getUserInitials();
  }

  // Load dashboard metrics and recent incidents
  private loadDashboardData(): void {
    this.loading = true;

    // Use actual service to fetch data
    this.incidentService.getDashboardData().subscribe({
      next: (data: any) => {
        this.totalIncidents = data.totalIncidents;
        this.activeAlerts = data.activeAlerts;
        this.totalVehicles = data.totalVehicles;
        this.totalLocations = data.totalLocations;
        this.incidents = data.recentIncidents;
        this.noData = this.incidents.length === 0;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error loading dashboard data:', error);
        this.loading = false;
        // Fallback to mock data on error
        this.totalIncidents = 1;
        this.activeAlerts = 1;
        this.totalVehicles = 2;
        this.totalLocations = 5;
        this.incidents = [
          {
            incidentId: 1,
            type: 'Accident',
            description: 'Major Accident - MG Road',
            severity: 'High',
            timestamp: new Date('2025-09-12T09:45:00'),
            status: 'Active',
            location: {
              locationId: 1,
              name: 'MG Road',
              roadName: 'MG Road',
              latitude: 12.9716,
              longitude: 77.5946,
              description: 'Busy road in Bangalore',
              coordinates: '12.9716,77.5946',
              sensors: ['Sensor1'],
              cameras: ['Camera1']
            } as any,
            reportedBy: undefined
          }
        ];
        this.noData = false;
      }
    });
  }

  // Get CSS class for status badge
  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'active':
        return 'status-active';
      case 'pending':
        return 'status-pending';
      case 'closed':
        return 'status-closed';
      default:
        return '';
    }
  }

  // View incident details
  viewIncident(id: number): void {
    this.router.navigate(['/user/incident', id]);
  }

  // Dismiss alert
  dismissAlert(): void {
    this.showAlert = false;
  }

  // Logout user
  logout(): void {
    // Clear user data from service/localStorage if needed
    this.userService.logout();
    // Navigate to landing page
    this.router.navigate(['/']);
  }
}
