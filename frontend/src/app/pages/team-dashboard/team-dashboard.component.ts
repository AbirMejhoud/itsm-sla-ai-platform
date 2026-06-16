import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TicketListComponent } from '../../components/ticket-list/ticket-list.component';
import { Ticket } from '../../models/models';
import { TicketService } from '../../services/ticket.service';
import { AiService } from '../../services/ai.service';

@Component({
  selector: 'app-team-dashboard',
  standalone: true,
  imports: [CommonModule, TicketListComponent],
  template: `
    <div class="container grid">
      <div class="card">
        <h2>Interface Technicien</h2>
      </div>
      <app-ticket-list [tickets]="tickets" title="Mes incidents équipe" mode="team"
        (changeStatus)="changeStatus($event)" (aiTreat)="treatWithAi($event)"></app-ticket-list>
    </div>
  `
})
export class TeamDashboardComponent implements OnInit {
  tickets: Ticket[] = [];
  constructor(private ticketService: TicketService, private aiService: AiService) {}
  ngOnInit() { this.load(); }
  load() { this.ticketService.list().subscribe(data => this.tickets = data); }
  changeStatus(event: any) {
    this.ticketService.updateStatus(event.ticketId, { status: event.status, note: event.note }).subscribe(() => this.load());
  }
  treatWithAi(ticketId: string) {
    this.aiService.treatTicket(ticketId).subscribe(() => this.load());
  }
}
