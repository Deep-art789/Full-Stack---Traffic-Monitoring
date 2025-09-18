import { Location } from '../location/location';

export interface Sensor {
  sensorId: number;
  type: string;
  status: string;
  installationDate: string;
  lastMaintenanceDate: string;
  location: Location;
}