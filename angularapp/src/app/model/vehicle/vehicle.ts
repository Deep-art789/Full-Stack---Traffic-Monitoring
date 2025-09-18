import { Location } from '../location/location';
import { Sensor } from '../sensor/sensor';

export interface Vehicle {
  vehicleId: number;
  dataId: number;
  timestamp: Date;
  vehicleCount: number;
  avgSpeed: number;
  vehicleType: string;
  location: Location;
  sensor: Sensor;
  plateNumber?: string;
  status?: string;
  violations?: string[];
  lastSeen?: Date;
}