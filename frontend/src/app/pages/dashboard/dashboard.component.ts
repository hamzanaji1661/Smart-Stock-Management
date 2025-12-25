import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { SalesService } from '../../services/sales.service';
import { AlertService } from '../../services/alert.service';
import { AIService } from '../../services/ai.service';
import { forkJoin } from 'rxjs';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
    productService = inject(ProductService);
    salesService = inject(SalesService);
    alertService = inject(AlertService);
    aiService = inject(AIService);

    stats = {
        totalProducts: 0,
        lowStockItems: 0,
        totalSales: 0,
        activeAlerts: 0,
        aiPredictions: 0
    };

    recentActivity: any[] = [];

    ngOnInit() {
        this.loadData();
    }

    loadData() {
        forkJoin({
            products: this.productService.getProducts(),
            sales: this.salesService.getSales(),
            alerts: this.alertService.getAlerts(),
            predictions: this.aiService.getPredictions()
        }).subscribe({
            next: (data) => {
                this.stats.totalProducts = data.products.length;
                this.stats.lowStockItems = data.products.filter(p => p.stockQuantity < 10).length; // Assumption
                this.stats.totalSales = data.sales.reduce((sum, sale) => sum + sale.totalPrice, 0);
                this.stats.activeAlerts = data.alerts.filter(a => !a.read).length;
                this.stats.aiPredictions = data.predictions.length;

                // Mock recent activity for now from alerts and sales
                this.recentActivity = [
                    ...data.alerts.slice(0, 3).map(a => ({ type: 'alert', message: a.message, time: a.timestamp })),
                    ...data.sales.slice(0, 3).map(s => ({ type: 'sale', message: `Sale #${s.id}`, time: s.date }))
                ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
            },
            error: (err) => console.error('Error loading dashboard data', err)
        });
    }
}
