import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Location } from '../../../model/location/location';
import { LocationService } from '../../../service/location';

@Component({
  selector: 'app-user-location',
  templateUrl: './location.html',
  styleUrls: ['./location.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class LocationComponent implements OnInit {
  locations: Location[] = [];
  selectedLocation: Location | null = null;
  searchQuery = '';
  loading = false;
  error: string | null = null;
  showCameraFeed = false;
  location: Partial<Location> = { name: '', roadName: '', latitude: null, longitude: null, description: '' };
  selectedTime = 'now';

  constructor(private locationService: LocationService) {}

  ngOnInit(): void {
    this.loadLocations();
  }

  loadLocations(): void {
    this.loading = true;
    this.error = null;
    this.locationService.getLocations().subscribe({
      next: (locations: Location[]) => {
        this.locations = locations;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading locations:', err);
        this.error = 'Failed to load locations';
        this.loading = false;
      }
    });
  }

  get filteredLocations() {
    if (!this.searchQuery) {
      return this.locations;
    }
    const query = this.searchQuery.toLowerCase();
    return this.locations.filter(location =>
      location.name.toLowerCase().includes(query) ||
      location.roadName.toLowerCase().includes(query) ||
      location.description.toLowerCase().includes(query)
    );
  }

  searchLocation() {
    // Filter is handled in template via filteredLocations
    // Optional: API search if needed in future
  }

  selectLocation(location: Location) {
    this.selectedLocation = location;
  }

  openCameraFeed() {
    if (this.selectedLocation) {
      this.showCameraFeed = true;
      // Future: integrate actual camera feed
    }
  }

  closeCameraFeed() {
    this.showCameraFeed = false;
  }

  getCurrentTime(): string {
    return new Date().toLocaleTimeString();
  }

  addLocation() {
    if (!this.location.name?.trim() || !this.location.roadName?.trim()) {
      this.error = 'Name and road name are required';
      return;
    }
    this.loading = true;
    this.error = null;
    this.locationService.createLocation(this.location as Location).subscribe({
      next: (newLocation: Location) => {
        this.locations.push(newLocation);
        this.location = { name: '', roadName: '', latitude: null, longitude: null, description: '' };
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error adding location:', err);
        this.error = 'Failed to add location';
        this.loading = false;
      }
    });
  }
}
