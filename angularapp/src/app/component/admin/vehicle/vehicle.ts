import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Vehicle } from '../../../model/vehicle/vehicle';
import { Location } from '../../../model/location/location';
import { Sensor } from '../../../model/sensor/sensor';
import { VehicleService } from '../../../service/vehicle';

@Component({
  selector: 'app-vehicle',
  templateUrl: './vehicle.html',
  styleUrls: ['./vehicle.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class AdminVehicleComponent implements OnInit {
  searchTerm = '';
  selectedVehicle: Vehicle | null = null;
  loading = false;
  error: string | null = null;
  vehicles: Vehicle[] = [];
  showAddModal = false;
  newVehicle: Vehicle = {
    vehicleId: 0,
    dataId: 0,
    timestamp: new Date(),
    vehicleCount: 0,
    avgSpeed: 0,
    vehicleType: '',
    location: { locationId: 0, name: '', roadName: '', latitude: 0, longitude: 0, description: '' },
    sensor: { sensorId: 0, type: '', status: 'Active', installationDate: '', lastMaintenanceDate: '', location: { locationId: 0, name: '', roadName: '', latitude: 0, longitude: 0, description: '' } },
    plateNumber: '',
    status: '',
    violations: [],
    lastSeen: new Date()
  };
  currentViolation = '';
  violationsList: string[] = [];

  constructor(private vehicleService: VehicleService) {}

  ngOnInit(): void {
    this.loadVehicles();
  }

  loadVehicles(): void {
    this.loading = true;
    this.error = null;
    this.vehicleService.getVehicles().subscribe({
      next: (vehicles: Vehicle[]) => {
        this.vehicles = vehicles.map(v => ({
          ...v,
          timestamp: new Date(v.timestamp),
          plateNumber: v.plateNumber || `Plate-${v.vehicleId}`,
          status: v.avgSpeed > 60 ? 'Flagged' : 'Active',
          violations: v.violations || [],
          lastSeen: v.timestamp
        }));
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error loading vehicles:', error);
        this.error = 'Failed to load vehicles';
        this.loading = false;
      }
    });
  }

  get filteredVehicles(): Vehicle[] {
    if (!this.searchTerm) {
      return this.vehicles;
    }
    const term = this.searchTerm.toLowerCase();
    return this.vehicles.filter(vehicle =>
      vehicle.vehicleId.toString().includes(term) ||
      vehicle.dataId.toString().includes(term) ||
      vehicle.vehicleType.toLowerCase().includes(term) ||
      vehicle.location.name.toLowerCase().includes(term) ||
      vehicle.sensor.type.toLowerCase().includes(term) ||
      vehicle.timestamp.toLocaleString().toLowerCase().includes(term) ||
      vehicle.avgSpeed.toString().includes(term) ||
      vehicle.vehicleCount.toString().includes(term)
    );
  }

  get activeCount(): number {
    return this.vehicles.length; // All vehicles are 'active' data points
  }

  get flaggedCount(): number {
    return this.vehicles.filter(v => v.avgSpeed > 60).length; // Example: flagged if avgSpeed > 60
  }

  viewVehicleDetails(vehicle: Vehicle) {
    this.selectedVehicle = vehicle;
  }

  closeVehicleDetails() {
    this.selectedVehicle = null;
  }

  openAddModal(): void {
    this.showAddModal = true;
    this.newVehicle = {
      vehicleId: 0,
      dataId: 0,
      timestamp: new Date(),
      vehicleCount: 0,
      avgSpeed: 0,
      vehicleType: '',
      location: { locationId: 0, name: '', roadName: '', latitude: 0, longitude: 0, description: '' },
      sensor: { sensorId: 0, type: '', status: 'Active', installationDate: '', lastMaintenanceDate: '', location: { locationId: 0, name: '', roadName: '', latitude: 0, longitude: 0, description: '' } },
      plateNumber: '',
      status: '',
      violations: [],
      lastSeen: new Date()
    };
    this.currentViolation = '';
    this.violationsList = [];
  }

  closeAddModal(): void {
    this.showAddModal = false;
  }

  addViolation(): void {
    if (this.currentViolation.trim()) {
      this.violationsList.push(this.currentViolation.trim());
      this.currentViolation = '';
    }
  }

  removeViolation(index: number): void {
    this.violationsList.splice(index, 1);
  }

  saveVehicle(): void {
    this.newVehicle.violations = this.violationsList;
    this.vehicleService.createVehicle(this.newVehicle).subscribe({
      next: (savedVehicle: Vehicle) => {
        this.closeAddModal();
        this.loadVehicles();
      },
      error: (error: any) => {
        console.error('Error saving vehicle:', error);
        this.error = 'Failed to save vehicle';
      }
    });
  }

  removeVehicle(vehicle: Vehicle): void {
    if (confirm(`Are you sure you want to remove vehicle ${vehicle.plateNumber || vehicle.vehicleId}?`)) {
      if (vehicle.vehicleId) {
        this.vehicleService.deleteVehicle(vehicle.vehicleId).subscribe({
          next: () => {
            this.vehicles = this.vehicles.filter(v => v.vehicleId !== vehicle.vehicleId);
            if (this.selectedVehicle?.vehicleId === vehicle.vehicleId) {
              this.selectedVehicle = null;
            }
          },
          error: (error) => {
            console.error('Error deleting vehicle:', error);
            this.error = 'Failed to delete vehicle';
          }
        });
      }
    }
  }
}
