import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [CommonModule, RouterLink, RouterLinkActive],
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
    authService = inject(AuthService);

    menuItems = [
        { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
        { label: 'Products', icon: 'inventory_2', route: '/products' },
        { label: 'Stock', icon: 'warehouse', route: '/stock' },
        { label: 'Sales', icon: 'point_of_sale', route: '/sales' },
        { label: 'Alerts', icon: 'notifications', route: '/alerts' },
        { label: 'AI Predictions', icon: 'psychology', route: '/ai' },
    ];

    logout() {
        this.authService.logout();
    }
}
