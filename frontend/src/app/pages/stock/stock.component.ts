import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StockService, StockItem } from '../../services/stock.service';
import { ProductService, Product } from '../../services/product.service';
import { forkJoin } from 'rxjs';

interface StockViewModel extends StockItem {
    productName: string;
    sku: string;
}

@Component({
    selector: 'app-stock',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './stock.component.html',
    styleUrls: ['./stock.component.css']
})
export class StockComponent implements OnInit {
    stockService = inject(StockService);
    productService = inject(ProductService);

    stockItems: StockViewModel[] = [];
    products: Product[] = [];

    ngOnInit() {
        this.loadData();
    }

    loadData() {
        forkJoin({
            stocks: this.stockService.getStockItems(),
            products: this.productService.getProducts()
        }).subscribe({
            next: (data) => {
                this.products = data.products;
                this.stockItems = data.stocks.map(item => {
                    const product = this.products.find(p => p.id === item.productId);
                    return {
                        ...item,
                        productName: product ? product.name : 'Unknown Product',
                        sku: product ? product.sku : 'N/A'
                    };
                });
            },
            error: (err) => console.error('Error loading stock data', err)
        });
    }

    updateQuantity(item: StockViewModel) {
        // Simple prompt for now, or use inline edit
        const newQuantity = prompt(`Enter new quantity for ${item.productName}:`, item.quantity.toString());
        if (newQuantity !== null) {
            const quantity = parseInt(newQuantity, 10);
            if (!isNaN(quantity) && quantity >= 0) {
                this.stockService.updateStock(item.id, quantity).subscribe(() => {
                    this.loadData();
                });
            }
        }
    }
}
