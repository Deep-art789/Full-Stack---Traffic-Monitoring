import { Location } from '../location/location';
import { Incident } from '../incident/incident';

export interface Alert {
  alertId: number;
  type: string;
  message: string;
  severity: string;
  timestamp: Date;
  isActive: boolean;
  location: Location;
  triggeredByIncident?: Incident | null;
}
