import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Alert } from '../model/alert/alert';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  private apiUrl = 'http://localhost:9090/api/alert'; // Adjust to your backend URL

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json'
    });
  }

  getAlerts(): Observable<Alert[]> {
    return this.http.get<Alert[]>(this.apiUrl);
  }

  getAlert(id: number): Observable<Alert> {
    return this.http.get<Alert>(`${this.apiUrl}/${id}`);
  }

  createAlert(alert: Alert): Observable<Alert> {
    // Ensure location coordinates are properly handled
    const alertToSend = {
      ...alert,
      location: alert.location ? {
        ...alert.location,
        latitude: alert.location.latitude || null,
        longitude: alert.location.longitude || null
      } : null
    };
    return this.http.post<Alert>(this.apiUrl, alertToSend, { headers: this.getHeaders() });
  }

  updateAlert(alertId: number, alert: Partial<Alert>): Observable<Alert> {
    // Ensure location coordinates are properly handled
    const alertToUpdate = {
      ...alert,
      location: alert.location ? {
        ...alert.location,
        latitude: alert.location.latitude || null,
        longitude: alert.location.longitude || null
      } : null
    };
    return this.http.put<Alert>(`${this.apiUrl}/${alertId}`, alertToUpdate, { headers: this.getHeaders() });
  }

  deleteAlert(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getAlertsInLastHour(): number {
    // Stub: return number of alerts in last hour (mock for now)
    return 5;
  }


  acknowledgeAlert(alertId: number): Observable<Alert> {
    return this.updateAlert(alertId, { isActive: false });
  }

  resolveAlert(alertId: number): Observable<Alert> {
    return this.updateAlert(alertId, { isActive: false });
  }

  markFalsePositive(alertId: number): Observable<Alert> {
    return this.updateAlert(alertId, { isActive: false });
  }
}
