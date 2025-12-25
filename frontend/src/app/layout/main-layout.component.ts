import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar.component';

@Component({
    selector: 'app-main-layout',
    standalone: true,
    imports: [CommonModule, RouterOutlet, SidebarComponent],
    template: `
    <div class="app-container">
      <app-sidebar></app-sidebar>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
    styles: [`
    .app-container {
      display: flex;
      min-height: 100vh;
      background-color: var(--bg-body);
    }
    .main-content {
      flex: 1;
      margin-left: 260px; /* Width of sidebar */
      padding: 2rem;
      overflow-x: hidden;
    }
  `]
})
export class MainLayoutComponent { }
