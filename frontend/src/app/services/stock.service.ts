import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, tap } from 'rxjs';

export interface StockItem {
    id: number;
    productId: number;
    quantity: number;
    location: string;
}

@Injectable({
    providedIn: 'root'
})
export class StockService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/stock`;

    stockItems = signal<StockItem[]>([]);

    getStockItems(): Observable<StockItem[]> {
        return this.http.get<StockItem[]>(this.apiUrl).pipe(
            tap(items => this.stockItems.set(items))
        );
    }

    updateStock(productId: number, quantity: number): Observable<StockItem> {
        return this.http.put<StockItem>(`${this.apiUrl}/product/${productId}`, { quantity }).pipe(
            tap(() => this.getStockItems().subscribe())
        );
    }

    createStock(stock: any): Observable<StockItem> {
        return this.http.post<StockItem>(this.apiUrl, stock).pipe(
            tap(() => this.getStockItems().subscribe())
        );
    }
}
