import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, tap } from 'rxjs';

export interface Prediction {
    productId: number;
    predictedStockOutDate: string;
    recommendedReorderQuantity: number;
    confidenceScore: number;
}

@Injectable({
    providedIn: 'root'
})
export class AIService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/ai`; // Gateway routes to Python service

    predictions = signal<Prediction[]>([]);

    getPredictions(): Observable<Prediction[]> {
        return this.http.post<Prediction[]>(`${this.apiUrl}/predict`, { days_in_future: 7 }).pipe(
            tap(predictions => this.predictions.set(predictions))
        );
    }
}
