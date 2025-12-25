import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, tap } from 'rxjs';

export interface Sale {
    id: number;
    productId: number;
    quantity: number;
    totalPrice: number;
    date: string;
}

@Injectable({
    providedIn: 'root'
})
export class SalesService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/sales`;

    sales = signal<Sale[]>([]);

    getSales(): Observable<Sale[]> {
        return this.http.get<Sale[]>(this.apiUrl).pipe(
            tap(sales => this.sales.set(sales))
        );
    }

    recordSale(sale: Partial<Sale>): Observable<Sale> {
        return this.http.post<Sale>(this.apiUrl, sale).pipe(
            tap(() => this.getSales().subscribe())
        );
    }
}
