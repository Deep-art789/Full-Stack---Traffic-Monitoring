import { Location } from '../location/location';
import { User } from '../user/user';

export interface Incident {
  incidentId: number;
  type: string;
  description: string;
  severity: string;
  timestamp: Date;
  status: string;
  location: Location;
  reportedBy?: User;
}