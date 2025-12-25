import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>Welcome Back</h2>
        <p class="subtitle">Sign in to your account</p>
        
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="username">Username</label>
            <input id="username" type="text" formControlName="username" placeholder="Enter your username">
          </div>
          
          <div class="form-group">
            <label for="password">Password</label>
            <input id="password" type="password" formControlName="password" placeholder="••••••••">
          </div>
          
          <button type="submit" class="btn btn-primary btn-full" [disabled]="loginForm.invalid">
            Sign In
          </button>
        </form>
        
        <p class="footer-text">
          Don't have an account? <a routerLink="/register">Register</a>
        </p>
      </div>
    </div>
  `,
    styles: [`
    .auth-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background-color: var(--bg-body);
    }
    
    .auth-card {
      background-color: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 2.5rem;
      width: 100%;
      max-width: 400px;
      box-shadow: var(--shadow-xl);
    }
    
    h2 {
      text-align: center;
      margin-bottom: 0.5rem;
      font-size: 1.75rem;
    }
    
    .subtitle {
      text-align: center;
      color: var(--text-muted);
      margin-bottom: 2rem;
    }
    
    .form-group {
      margin-bottom: 1.5rem;
    }
    
    label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: var(--text-muted);
    }
    
    input {
      width: 100%;
      padding: 0.75rem;
      background-color: var(--bg-body);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      color: var(--text-main);
      box-sizing: border-box;
    }
    
    input:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: 0 0 0 2px rgba(124, 58, 237, 0.2);
    }
    
    .btn-full {
      width: 100%;
      margin-top: 1rem;
    }
    
    .footer-text {
      text-align: center;
      margin-top: 2rem;
      color: var(--text-muted);
    }
    
    .footer-text a {
      color: var(--primary);
      font-weight: 600;
    }
    
    .footer-text a:hover {
      text-decoration: underline;
    }
  `]
})
export class LoginComponent {
    fb = inject(FormBuilder);
    authService = inject(AuthService);

    loginForm = this.fb.group({
        username: ['', Validators.required],
        password: ['', Validators.required]
    });

    onSubmit() {
        if (this.loginForm.valid) {
            const { username, password } = this.loginForm.value;
            if (username && password) {
                this.authService.login({ username, password }).subscribe({
                    error: (err) => alert('Login failed') // Simple error handling for now
                });
            }
        }
    }
}
