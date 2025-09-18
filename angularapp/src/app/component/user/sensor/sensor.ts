import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SensorService } from '../../../service/sensor';
import { Sensor } from '../../../model/sensor/sensor';

@Component({
  selector: 'app-user-sensor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sensor.html',
  styleUrls: ['./sensor.css']
})
export class UserSensorComponent implements OnInit {
  searchTerm = '';
  selectedSensor: Sensor | null = null;
  loading = false;
  error: string | null = null;
  sensors: Sensor[] = [];

  constructor(private sensorService: SensorService) {}

  ngOnInit(): void {
    this.loadSensors();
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
  }

  closeDetails() {
    this.selectedSensor = null;
  }
}