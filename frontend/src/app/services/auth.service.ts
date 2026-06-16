import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../core/api.service';
import { AuthResponse, Role } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  user = signal<AuthResponse | null>(this.restore());

  constructor(private api: ApiService, private router: Router) {}

  login(email: string, password: string) {
    return this.api.post<AuthResponse>('/auth/login', { email, password });
  }

  saveSession(response: AuthResponse) {
    localStorage.setItem('token', response.token);
    localStorage.setItem('session', JSON.stringify(response));
    this.user.set(response);
  }

  hasRole(role: Role): boolean {
    return this.user()?.roles.includes(role) ?? false;
  }

  isHelpdeskOrAdmin(): boolean {
    return this.hasRole('ADMIN') || this.hasRole('HELPDESK');
  }

  isTeamMember(): boolean {
    return this.hasRole('TEAM_MEMBER');
  }

  isClient(): boolean {
    return this.hasRole('CLIENT');
  }

  logout() {
    localStorage.clear();
    this.user.set(null);
    this.router.navigateByUrl('/login');
  }

  private restore(): AuthResponse | null {
    const raw = localStorage.getItem('session');
    return raw ? JSON.parse(raw) : null;
  }
}
