import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>Create Account</h2>
        <p class="subtitle">Join Smart Stock Management</p>
        
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="username">Username</label>
            <input id="username" type="text" formControlName="username" placeholder="Choose a username">
          </div>
          
          <div class="form-group">
            <label for="email">Email</label>
            <input id="email" type="email" formControlName="email" placeholder="name@company.com">
          </div>
          
          <div class="form-group">
            <label for="password">Password</label>
            <input id="password" type="password" formControlName="password" placeholder="••••••••">
          </div>
          
          <button type="submit" class="btn btn-primary btn-full" [disabled]="registerForm.invalid">
            Create Account
          </button>
        </form>
        
        <p class="footer-text">
          Already have an account? <a routerLink="/login">Sign In</a>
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
export class RegisterComponent {
    fb = inject(FormBuilder);
    authService = inject(AuthService);

    registerForm = this.fb.group({
        username: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: ['', Validators.required]
    });

    onSubmit() {
        if (this.registerForm.valid) {
            const { username, email, password } = this.registerForm.value;
            if (username && email && password) {
                this.authService.register({ username, email, password }).subscribe({
                    error: (err) => alert('Registration failed')
                });
            }
        }
    }
}
