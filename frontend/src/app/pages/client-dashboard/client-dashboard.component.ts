import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TicketListComponent } from '../../components/ticket-list/ticket-list.component';
import { Ticket } from '../../models/models';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [CommonModule, TicketListComponent],
  template: `
    <div class="container grid">
      <div class="card">
        <h2>Interface Client</h2>
      </div>
      <app-ticket-list [tickets]="tickets" title="État de mes tickets" mode="client"></app-ticket-list>
    </div>
  `
})
export class ClientDashboardComponent implements OnInit {
  tickets: Ticket[] = [];
  constructor(private ticketService: TicketService) {}
  ngOnInit() { this.ticketService.list().subscribe(data => this.tickets = data); }
}
