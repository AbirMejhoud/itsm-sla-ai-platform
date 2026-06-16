import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TicketFormComponent } from '../../components/ticket-form/ticket-form.component';
import { TicketListComponent } from '../../components/ticket-list/ticket-list.component';
import { Ticket, TeamType, User } from '../../models/models';
import { TicketService } from '../../services/ticket.service';
import { UserService } from '../../services/user.service';
import { AiService } from '../../services/ai.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-helpdesk-dashboard',
  standalone: true,
  imports: [CommonModule, TicketFormComponent, TicketListComponent],
  template: `
    <div class="container grid">
      <div class="card">
        <h2>Interface Helpdesk / Admin</h2>
      </div>
      <app-ticket-form [teams]="teams" [clients]="clients" (submit)="createTicket($event)"></app-ticket-form>
      <app-ticket-list [tickets]="tickets" [teamMembers]="teamMembersMap" title="File Helpdesk" mode="helpdesk" [canDelete]="auth.hasRole('ADMIN')"
        (assign)="assign($event)" (changeStatus)="changeStatus($event)" (deleteTicket)="deleteTicket($event)" (aiTreat)="treatWithAi($event)"></app-ticket-list>
    </div>
  `
})
export class HelpdeskDashboardComponent implements OnInit {
  tickets: Ticket[] = [];
  teams: TeamType[] = [];
  clients: User[] = [];
  teamMembersMap: Record<string, User[]> = {};

  constructor(
    private ticketService: TicketService,
    private userService: UserService,
    private aiService: AiService,
    public auth: AuthService
  ) {}

  ngOnInit() {
    this.load();
    this.userService.teams().subscribe(teams => {
      this.teams = teams;
      teams.forEach(team => this.userService.teamMembers(team).subscribe(users => this.teamMembersMap[team] = users));
    });
    this.userService.clients().subscribe(clients => this.clients = clients);
  }

  load() { this.ticketService.list().subscribe(data => this.tickets = data); }

  createTicket(payload: any) {
    this.ticketService.create(payload).subscribe(ticket => this.tickets = [ticket, ...this.tickets]);
  }

  assign(event: any) {
    if (!event.teamMemberId) return;
    this.ticketService.assign(event.ticketId, { teamMemberId: event.teamMemberId }).subscribe(() => this.load());
  }

  changeStatus(event: any) {
    this.ticketService.updateStatus(event.ticketId, { status: event.status, note: event.note }).subscribe(() => this.load());
  }

  treatWithAi(ticketId: string) {
    this.aiService.treatTicket(ticketId).subscribe(() => this.load());
  }

  deleteTicket(ticketId: string) {
    if (!confirm('Supprimer cet incident ?')) return;
    this.ticketService.delete(ticketId).subscribe(() => this.load());
  }
}
