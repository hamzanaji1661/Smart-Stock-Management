import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertService, Alert } from '../../services/alert.service';

@Component({
    selector: 'app-alerts',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './alerts.component.html',
    styleUrls: ['./alerts.component.css']
})
export class AlertsComponent implements OnInit {
    alertService = inject(AlertService);

    alerts: Alert[] = [];

    ngOnInit() {
        this.loadAlerts();
    }

    loadAlerts() {
        this.alertService.getAlerts().subscribe(alerts => {
            this.alerts = alerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        });
    }

    markAsRead(id: number) {
        this.alertService.markAsRead(id).subscribe(() => {
            this.loadAlerts();
        });
    }
}
