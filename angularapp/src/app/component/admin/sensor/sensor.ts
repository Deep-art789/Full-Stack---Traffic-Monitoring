import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SensorService } from '../../../service/sensor';
import { LocationService } from '../../../service/location';
import { Sensor } from '../../../model/sensor/sensor';
import { Location } from '../../../model/location/location';

@Component({
  selector: 'app-sensor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sensor.html',
  styleUrls: ['./sensor.css']
})
export class SensorComponent implements OnInit {
  searchTerm = '';
  selectedSensor: Sensor | null = null;
  showAddModal = false;
  editing = false;
  loading = false;
  error: string | null = null;
  sensors: Sensor[] = [];
  locations: Location[] = [];
  newSensor: Partial<Sensor> = {
    type: '',
    status: 'Active',
    installationDate: '',
    lastMaintenanceDate: ''
  };
  editSensor: Partial<Sensor> = {};

  constructor(
    private sensorService: SensorService,
    private locationService: LocationService
  ) {}

  ngOnInit(): void {
    this.loadSensors();
    this.loadLocations();
  }

  loadSensors(): void {
    this.loading = true;
    this.error = null;
    this.sensorService.getSensors().subscribe({
      next: (sensors) => {
        this.sensors = sensors;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading sensors:', err);
        this.error = 'Failed to load sensors';
        this.loading = false;
      }
    });
  }

  loadLocations(): void {
    this.locationService.getLocations().subscribe({
      next: (locations) => {
        this.locations = locations;
      },
      error: (err) => {
        console.error('Error loading locations:', err);
      }
    });
  }

  get filteredSensors() {
    if (!this.searchTerm) {
      return this.sensors;
    }
    const term = this.searchTerm.toLowerCase();
    return this.sensors.filter(sensor =>
      sensor.sensorId.toString().includes(term) ||
      (sensor.location?.name || '').toLowerCase().includes(term) ||
      sensor.type.toLowerCase().includes(term) ||
      sensor.status.toLowerCase().includes(term)
    );
  }


  viewDetails(sensor: Sensor) {
    this.selectedSensor = sensor;
    this.editing = false;
  }

  closeDetails() {
    this.selectedSensor = null;
    this.editing = false;
    this.editSensor = {};
  }

  editSensorInPlace(sensor: Sensor) {
    this.selectedSensor = sensor;
    this.editing = true;
    this.editSensor = { ...sensor };
  }

  saveEdit() {
    if (this.selectedSensor && this.editSensor.sensorId) {
      this.sensorService.updateSensor(this.editSensor.sensorId, this.editSensor as Sensor).subscribe({
        next: (updated) => {
          const index = this.sensors.findIndex(s => s.sensorId === updated.sensorId);
          if (index !== -1) {
            this.sensors[index] = updated;
          }
          this.closeDetails();
          this.loadSensors(); // Refresh list
        },
        error: (err) => {
          console.error('Error updating sensor:', err);
          this.error = 'Failed to update sensor';
        }
      });
    }
  }


  addSensor() {
    this.showAddModal = true;
    this.newSensor = {
      type: '',
      status: 'Active',
      installationDate: '',
      lastMaintenanceDate: ''
    };
  }

  saveNewSensor() {
    if (this.newSensor.type && this.newSensor.location && (this.newSensor.location as Location).locationId) {
      this.sensorService.createSensor(this.newSensor as Sensor).subscribe({
        next: (created) => {
          this.sensors.push(created);
          this.closeAddModal();
          this.loadSensors(); // Refresh
        },
        error: (err) => {
          console.error('Error creating sensor:', err);
          this.error = 'Failed to create sensor';
        }
      });
    } else {
      alert('Please fill in all required fields.');
    }
  }

  closeAddModal() {
    this.showAddModal = false;
    this.newSensor = { type: '', status: 'Active', installationDate: '', lastMaintenanceDate: '' };
  }

  deleteSensor(id: number) {
    if (confirm(`Remove sensor ${id}?`)) {
      this.sensorService.deleteSensor(id).subscribe({
        next: () => {
          this.sensors = this.sensors.filter(s => s.sensorId !== id);
          if (this.selectedSensor?.sensorId === id) {
            this.closeDetails();
          }
          this.loadSensors(); // Refresh
        },
        error: (err) => {
          console.error('Error deleting sensor:', err);
          this.error = 'Failed to delete sensor';
        }
      });
    }
  }
}
