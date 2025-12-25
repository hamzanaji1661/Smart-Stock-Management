import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, tap } from 'rxjs';

export interface Alert {
    id: number;
    message: string;
    level: 'INFO' | 'WARNING' | 'CRITICAL';
    timestamp: string;
    read: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class AlertService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/alerts`;

    alerts = signal<Alert[]>([]);

    getAlerts(): Observable<Alert[]> {
        return this.http.get<Alert[]>(this.apiUrl).pipe(
            tap(alerts => this.alerts.set(alerts))
        );
    }

    markAsRead(id: number): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}/read`, {}).pipe(
            tap(() => this.getAlerts().subscribe())
        );
    }
}
