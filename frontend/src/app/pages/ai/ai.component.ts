import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AIService, Prediction } from '../../services/ai.service';
import { ProductService, Product } from '../../services/product.service';
import { forkJoin } from 'rxjs';

interface PredictionViewModel extends Prediction {
    productName: string;
}

@Component({
    selector: 'app-ai',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './ai.component.html',
    styleUrls: ['./ai.component.css']
})
export class AIComponent implements OnInit {
    aiService = inject(AIService);
    productService = inject(ProductService);

    predictions: PredictionViewModel[] = [];
    loading = true;

    ngOnInit() {
        this.loadData();
    }

    loadData() {
        this.loading = true;
        forkJoin({
            predictions: this.aiService.getPredictions(),
            products: this.productService.getProducts()
        }).subscribe({
            next: (data) => {
                const products = data.products;
                this.predictions = data.predictions.map(pred => {
                    const product = products.find(p => p.id === pred.productId);
                    return {
                        ...pred,
                        productName: product ? product.name : 'Unknown Product'
                    };
                }).sort((a, b) => new Date(a.predictedStockOutDate).getTime() - new Date(b.predictedStockOutDate).getTime());
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading AI data', err);
                // Mock data for demo if backend not ready
                this.mockData(data => {
                    const products = []; // Would need products to map
                    this.loading = false;
                });
                this.loading = false;
            }
        });
    }

    mockData(callback: (data: any) => void) {
        // Logic to mock if needed, but keeping it simple for now
    }
}
