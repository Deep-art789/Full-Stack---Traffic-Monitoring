import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Incident } from '../model/incident/incident';

@Injectable({
  providedIn: 'root'
})
export class IncidentService {
  private apiUrl = 'http://localhost:9090/api/incident'; // Adjust to match backend endpoint

  constructor(private http: HttpClient) { }

  getIncidents(): Observable<Incident[]> {
    return this.http.get<Incident[]>(this.apiUrl);
  }

  getDashboardData(): Observable<any> {
    // Stub: return mock dashboard data (implement API call when backend ready)
    return of({
      totalIncidents: 10,
      activeAlerts: 5,
      totalVehicles: 50,
      totalLocations: 20,
      recentIncidents: [
        {
          incidentId: 1,
          type: 'Accident',
          description: 'Major Accident',
          severity: 'High',
          timestamp: new Date(),
          status: 'Active',
          location: { locationId: 1, name: 'MG Road' },
          reportedBy: null
        }
      ]
    });
  }

  getIncident(id: number): Observable<Incident> {
    return this.http.get<Incident>(`${this.apiUrl}/${id}`);
  }

  createIncident(incident: Incident): Observable<Incident> {
    return this.http.post<Incident>(this.apiUrl, incident);
  }

  updateIncident(id: number, incident: Incident): Observable<Incident> {
    return this.http.put<Incident>(`${this.apiUrl}/${id}`, incident);
  }

  deleteIncident(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
