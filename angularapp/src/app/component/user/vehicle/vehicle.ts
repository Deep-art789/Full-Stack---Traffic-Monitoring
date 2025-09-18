import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Vehicle } from '../../../model/vehicle/vehicle';
import { Location } from '../../../model/location/location';
import { Sensor } from '../../../model/sensor/sensor';
import { VehicleService } from '../../../service/vehicle';

@Component({
  selector: 'app-user-vehicle',
  templateUrl: './vehicle.html',
  styleUrls: ['./vehicle.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class VehicleComponent implements OnInit {
  vehicles: Vehicle[] = [];
  selectedVehicle: Vehicle | null = null;
  loading = false;
  error: string | null = null;
  searchQuery = '';
  filterType = 'all';
  vehicle: Vehicle = {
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
      error: (err: any) => {
        console.error('Error loading vehicles:', err);
        this.error = 'Failed to load vehicle data';
        this.loading = false;
      }
    });
  }

  get filteredVehicles() {
    let filtered = this.vehicles;
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(v =>
        v.vehicleId.toString().includes(query) ||
        v.dataId.toString().includes(query) ||
        v.vehicleType.toLowerCase().includes(query) ||
        v.location.name.toLowerCase().includes(query) ||
        v.sensor.type.toLowerCase().includes(query) ||
        v.timestamp.toLocaleString().toLowerCase().includes(query) ||
        v.avgSpeed.toString().includes(query) ||
        v.vehicleCount.toString().includes(query)
      );
    }
    if (this.filterType !== 'all') {
      filtered = filtered.filter(v => v.vehicleType === this.filterType);
    }
    return filtered;
  }

  selectVehicle(vehicle: Vehicle) {
    this.selectedVehicle = vehicle;
  }

  get liveVehicleCount(): number {
    return this.vehicles.length;
  }

  get avgSpeed(): number {
    if (this.vehicles.length === 0) return 0;
    return this.vehicles.reduce((sum, v) => sum + v.avgSpeed, 0) / this.vehicles.length;
  }

  addVehicle(): void {
    this.vehicle.plateNumber = this.vehicle.plateNumber;
    this.vehicle.vehicleType = this.vehicle.vehicleType;
    this.vehicleService.createVehicle(this.vehicle).subscribe({
      next: (savedVehicle: Vehicle) => {
        this.vehicles.push(savedVehicle);
        this.vehicle = {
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
        this.error = null;
      },
      error: (err: any) => {
        console.error('Error adding vehicle:', err);
        this.error = 'Failed to add vehicle';
      }
    });
  }

  removeVehicle(vehicle: Vehicle) {
    if (!vehicle.vehicleId) {
      this.error = 'Cannot remove vehicle without ID';
      return;
    }
    if (confirm(`Are you sure you want to remove vehicle data point ${vehicle.vehicleType}?`)) {
      this.loading = true;
      this.vehicleService.deleteVehicle(vehicle.vehicleId).subscribe({
        next: () => {
          this.vehicles = this.vehicles.filter(v => v.vehicleId !== vehicle.vehicleId);
          this.loading = false;
        },
        error: (err: any) => {
          console.error('Error removing vehicle:', err);
          this.error = 'Failed to remove vehicle';
          this.loading = false;
        }
      });
    }
  }
}
