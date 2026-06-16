import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <div class="topbar">
      <div><strong>ITSM SLA</strong></div>
      <nav>
        <a *ngIf="auth.isHelpdeskOrAdmin()" routerLink="/app/helpdesk">Helpdesk</a>
        <a *ngIf="auth.isClient()" routerLink="/app/client">Mes tickets</a>
        <a *ngIf="auth.isTeamMember()" routerLink="/app/team">Mon équipe</a>
        <a *ngIf="auth.isHelpdeskOrAdmin()" routerLink="/app/ai">🤖 Assistant IA</a>
        <button class="secondary" (click)="auth.logout()">Déconnexion</button>
      </nav>
    </div>
    <router-outlet></router-outlet>
  `
})
export class AppShellComponent {
  constructor(public auth: AuthService) {}
}
