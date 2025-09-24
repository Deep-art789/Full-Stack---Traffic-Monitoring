
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Location } from '../../../model/location/location';
import { LocationService } from '../../../service/location';

@Component({
  selector: 'app-location',
  templateUrl: './location.html',
  styleUrls: ['./location.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class LocationComponent implements OnInit {
  filterType: string = 'all';
  selectedLocation: Location | null = null;
  loading = false;
  error: string | null = null;
  editing = false;
  editData: Partial<Location> = {};
  newLocation: Partial<Location> = { name: '', roadName: '', latitude: null, longitude: null, description: '' };
  locations: Location[] = [];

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
      error: (error) => {
        console.error('Error loading locations:', error);
        this.error = 'Failed to load locations';
        this.loading = false;
      }
    });
  }

  get filteredLocations() {
    if (this.filterType === 'all') {
      return this.locations;
    }
    return this.locations.filter(location => 
      location.roadName.toLowerCase().includes(this.filterType.toLowerCase())
    );
  }

  selectLocation(location: Location) {
    this.selectedLocation = location;
    this.editing = false;
  }

  closeLocationDetails() {
    this.selectedLocation = null;
    this.editing = false;
    this.editData = {};
  }

  addLocation() {
    if (this.newLocation.name?.trim() && this.newLocation.roadName?.trim()) {
      this.locationService.createLocation(this.newLocation as Location).subscribe({
        next: (createdLocation: Location) => {
          this.locations.push(createdLocation);
          this.newLocation = { name: '', roadName: '', latitude: null, longitude: null, description: '' };
        },
        error: (error) => {
          console.error('Error adding location:', error);
          this.error = 'Failed to add location';
        }
      });
    }
  }

  editLocation(location: Location) {
    this.selectedLocation = location;
    this.editing = true;
    this.editData = { ...location };
  }

  saveEdit() {
    if (this.selectedLocation && this.editData.locationId) {
      this.locationService.updateLocation(this.editData.locationId, this.editData as Location).subscribe({
        next: (updatedLocation: Location) => {
          const index = this.locations.findIndex(l => l.locationId === updatedLocation.locationId);
          if (index !== -1) {
            this.locations[index] = updatedLocation;
          }
          this.closeLocationDetails();
        },
        error: (error) => {
          console.error('Error updating location:', error);
          this.error = 'Failed to update location';
        }
      });
    }
  }

  removeLocation(locationId: number) {
    this.locationService.deleteLocation(locationId).subscribe({
      next: () => {
        this.locations = this.locations.filter(l => l.locationId !== locationId);
        if (this.selectedLocation?.locationId === locationId) {
          this.closeLocationDetails();
        }
      },
      error: (error) => {
        console.error('Error deleting location:', error);
        this.error = 'Failed to delete location';
      }
    });
  }

  applyFilter(type: string) {
    this.filterType = type;
  }
}
