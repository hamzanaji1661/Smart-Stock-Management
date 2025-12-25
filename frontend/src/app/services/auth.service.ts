import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, tap, map } from 'rxjs';
import { Router } from '@angular/router';

export interface User {
    id: number;
    username: string;
    email: string;
    role: string;
    token?: string;
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface RegisterRequest {
    username: string;
    password: string;
    email: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private http = inject(HttpClient);
    private router = inject(Router);
    private apiUrl = `${environment.apiUrl}/auth`;

    currentUser = signal<User | null>(this.getUserFromStorage());

    login(credentials: LoginRequest): Observable<User> {
        return this.http.post(`${this.apiUrl}/token`, credentials, { responseType: 'text' }).pipe(
            map(token => {
                const user: User = {
                    id: 0, // Backend doesn't return ID on login
                    username: credentials.username,
                    email: '',
                    role: 'USER', // Default role assumption
                    token: token
                };
                return user;
            }),
            tap(user => {
                this.currentUser.set(user);
                this.saveUserToStorage(user);
                this.router.navigate(['/dashboard']);
            })
        );
    }

    register(data: RegisterRequest): Observable<User> {
        return this.http.post(`${this.apiUrl}/register`, data, { responseType: 'text' }).pipe(
            map(response => {
                const user: User = {
                    id: 0,
                    username: data.username,
                    email: data.email,
                    role: 'USER'
                };
                return user;
            }),
            tap(user => {
                this.currentUser.set(user);
                this.saveUserToStorage(user);
                this.router.navigate(['/login']); // Redirect to login after register
            })
        );
    }

    logout() {
        this.currentUser.set(null);
        localStorage.removeItem('user');
        this.router.navigate(['/login']);
    }

    private saveUserToStorage(user: User) {
        if (user.token) {
            localStorage.setItem('token', user.token);
        }
        localStorage.setItem('user', JSON.stringify(user));
    }

    private getUserFromStorage(): User | null {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    }
}
