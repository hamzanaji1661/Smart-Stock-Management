import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProductService, Product } from '../../services/product.service';
import { StockService } from '../../services/stock.service';
import { forkJoin } from 'rxjs';

@Component({
    selector: 'app-products',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './products.component.html',
    styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
    productService = inject(ProductService);
    stockService = inject(StockService);
    fb = inject(FormBuilder);

    products: Product[] = [];
    showForm = false;
    isEditing = false;
    editingId: number | null = null;

    productForm = this.fb.group({
        name: ['', Validators.required],
        description: [''],
        price: [0, [Validators.required, Validators.min(0)]],
        stockQuantity: [0, [Validators.required, Validators.min(0)]],
        sku: ['', Validators.required]
    });

    ngOnInit() {
        this.loadProducts();
    }

    toggleForm() {
        this.showForm = !this.showForm;
        if (!this.showForm) {
            this.resetForm();
        }
    }

    onSubmit() {
        console.log('onSubmit called');
        console.log('Form Valid:', this.productForm.valid);
        console.log('Form Value:', this.productForm.value);
        console.log('Form Errors:', this.getFormValidationErrors());

        if (this.productForm.valid) {
            const productData = this.productForm.value as Product;
            console.log('Sending Product Data:', productData);

            if (this.isEditing && this.editingId) {
                this.productService.updateProduct(this.editingId, productData).subscribe({
                    next: () => {
                        // Also update stock
                        const newStock = this.productForm.value.stockQuantity || 0;
                        this.stockService.updateStock(this.editingId!, newStock).subscribe({
                            next: () => {
                                this.loadProducts();
                                this.toggleForm();
                            },
                            error: (err) => {
                                console.error('Error updating stock:', err);
                                alert('Product updated, but failed to update stock. Check console.');
                                this.loadProducts();
                                this.toggleForm();
                            }
                        });
                    },
                    error: (err) => {
                        console.error('Error updating product:', err);
                        alert('Failed to update product. Check console for details.');
                    }
                });
            } else {
                this.productService.createProduct(productData).subscribe({
                    next: (newProduct) => {
                        // Create Stock for the new product
                        const initialStock = this.productForm.value.stockQuantity || 0;
                        const stockData = {
                            productId: newProduct.id,
                            quantity: initialStock,
                            minThreshold: 10 // Default threshold
                        };

                        this.stockService.createStock(stockData).subscribe({
                            next: () => {
                                this.loadProducts();
                                this.toggleForm();
                            },
                            error: (err) => {
                                console.error('Error creating stock entry:', err);
                                alert('Product created, but failed to initialize stock. Please check logs.');
                                this.loadProducts(); // Load anyway to show the partial success
                                this.toggleForm();
                            }
                        });
                    },
                    error: (err) => {
                        console.error('Error creating product:', err);
                        alert('Failed to create product. Check console for details.');
                    }
                });
            }
        }
    }

    editProduct(product: Product) {
        this.isEditing = true;
        this.editingId = product.id;
        this.productForm.patchValue(product);
        this.showForm = true;
    }

    deleteProduct(id: number) {
        if (confirm('Are you sure you want to delete this product?')) {
            this.productService.deleteProduct(id).subscribe({
                next: () => {
                    this.loadProducts();
                },
                error: (err) => {
                    console.error('Error deleting product:', err);
                    alert('Failed to delete product. Check console for details.');
                }
            });
        }
    }

    resetForm() {
        this.productForm.reset({ price: 0, stockQuantity: 0 });
        this.isEditing = false;
        this.editingId = null;
    }

    loadProducts() {
        forkJoin({
            products: this.productService.getProducts(),
            stocks: this.stockService.getStockItems()
        }).subscribe(({ products, stocks }) => {
            // Map stock quantity to products
            this.products = products.map(product => {
                const stockItem = stocks.find(s => s.productId === product.id);
                return {
                    ...product,
                    stockQuantity: stockItem ? stockItem.quantity : 0
                };
            });
        });
    }
    getFormValidationErrors() {
        const errors: any = {};
        Object.keys(this.productForm.controls).forEach(key => {
            const controlErrors = this.productForm.get(key)?.errors;
            if (controlErrors) {
                errors[key] = controlErrors;
            }
        });
        return errors;
    }
}
