import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AlertService } from '../../../service/alert';
import { UserService } from '../../../service/user';
import { User } from '../../../model/user/user';
import { VehicleService } from '../../../service/vehicle';
import { LocationService } from '../../../service/location';
import { SensorService } from '../../../service/sensor';
import { Sensor } from '../../../model/sensor/sensor';
import { Location } from '../../../model/location/location';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css'],
  standalone: true,
  imports: [CommonModule]
})
export class AdminDashboardComponent implements OnInit {
  recentActivity = [
    { message: 'User logged in', time: '10:23 AM' },
    { message: 'New incident reported', time: '11:00 AM' }
  ];

  activeIncidents = 5;
  totalVehicles = 0;
  onlineSensors = 0;
  totalSensors = 0;
  alertsLastHour = 0;
  newUsers = 0;
  users: User[] = [];
  totalLocations = 0;
  locations: Location[] = [];

  constructor(
    private router: Router,
    private alertService: AlertService,
    private vehicleService: VehicleService,
    private locationService: LocationService,
    private sensorService: SensorService,
    private userService: UserService
  ) {}

  sensors: Sensor[] = [];

  ngOnInit() {
    this.alertsLastHour = this.alertService.getAlertsInLastHour();
    this.totalVehicles = this.vehicleService.getTotalVehicles();
    this.loadLocations();
    this.loadSensors();
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.newUsers = users.length; // Total users as 'new' for now
      },
      error: (err) => {
        console.error('Error loading users:', err);
        this.newUsers = 0;
      }
    });
  }

  loadSensors(): void {
    this.sensorService.getSensors().subscribe({
      next: (sensors) => {
        this.sensors = sensors;
        this.totalSensors = sensors.length;
        this.onlineSensors = sensors.filter(s => s.status === 'Active').length;
      },
      error: (err) => {
        console.error('Error loading sensors:', err);
        this.totalSensors = 0;
        this.onlineSensors = 0;
      }
    });
  }

  loadLocations(): void {
    this.locationService.getLocations().subscribe({
      next: (locations) => {
        this.locations = locations;
        this.totalLocations = locations.length;
      },
      error: (err) => {
        console.error('Error loading locations:', err);
        this.totalLocations = 0;
      }
    });
  }

  logout() {
    this.router.navigate(['/admin-login']);
  }

  createIncident() {
    this.router.navigate(['/admin/incident']);
  }

  viewUsers() {
    this.router.navigate(['/admin/users']);
  }

  addNewUser() {
    this.router.navigate(['/admin/users']);
  }
   
  viewAlerts() {
    this.router.navigate(['/admin/alert']);
  }
   
  viewSensors() {
    this.router.navigate(['/admin/sensor']);
  }
   
  viewIncidents() {
    this.router.navigate(['/admin/incident']);
  }
   
  viewVehicles() {
    this.router.navigate(['/admin/vehicle']);
  }
  
  viewLocations() {
    this.router.navigate(['/admin/location']);
  }
}
