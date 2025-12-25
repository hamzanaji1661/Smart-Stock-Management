import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SalesService, Sale } from '../../services/sales.service';
import { ProductService, Product } from '../../services/product.service';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { forkJoin } from 'rxjs';

interface SaleViewModel extends Sale {
    productName: string;
}

@Component({
    selector: 'app-sales',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './sales.component.html',
    styleUrls: ['./sales.component.css']
})
export class SalesComponent implements OnInit {
    salesService = inject(SalesService);
    productService = inject(ProductService);
    fb = inject(FormBuilder);

    sales: SaleViewModel[] = [];
    products: Product[] = [];
    showForm = false;

    saleForm = this.fb.group({
        productId: ['', Validators.required],
        quantity: [1, [Validators.required, Validators.min(1)]]
    });

    ngOnInit() {
        this.loadData();
    }

    loadData() {
        forkJoin({
            sales: this.salesService.getSales(),
            products: this.productService.getProducts()
        }).subscribe({
            next: (data) => {
                this.products = data.products;
                const products = data.products;
                this.sales = data.sales.map(sale => {
                    const product = products.find(p => p.id === sale.productId);
                    return {
                        ...sale,
                        productName: product ? product.name : 'Unknown Product'
                    };
                }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            },
            error: (err) => {
                console.error('Error loading sales data', err);
                alert('Failed to load sales/products. Server might be down. Error: ' + JSON.stringify(err));
            }
        });
    }

    toggleForm() {
        this.showForm = !this.showForm;
        if (!this.showForm) {
            this.saleForm.reset({ quantity: 1 });
        }
    }

    onSubmit() {
        console.log('Sales onSubmit called');
        console.log('Form Valid:', this.saleForm.valid);
        console.log('Form Value:', this.saleForm.value);

        if (this.saleForm.valid) {
            const saleData = {
                productId: Number(this.saleForm.value.productId),
                quantity: this.saleForm.value.quantity || 1
            };
            console.log('Sending Sale Payload:', saleData);

            this.salesService.recordSale(saleData).subscribe({
                next: () => {
                    this.loadData();
                    this.toggleForm();
                },
                error: (err) => {
                    console.error('Error recording sale', err);
                    alert('Failed to record sale. Check console for details. Error: ' + JSON.stringify(err));
                }
            });
        }
    }
}
