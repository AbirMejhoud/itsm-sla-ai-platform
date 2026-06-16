import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Ticket, TicketStatus, User } from '../../models/models';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  template: `
    <div class="card">
      <h3>{{ title }}</h3>
      <table>
        <thead>
          <tr>
            <th>Incident</th>
            <th>Client</th>
            <th>Priorité</th>
            <th>Statut</th>
            <th>Équipe</th>
            <th>Suivi SLA</th>
            <th *ngIf="mode !== 'client'">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let ticket of tickets">
            <td>
              <strong>{{ ticket.title }}</strong><br>
              <small>{{ ticket.description }}</small>
              <div class="ai-result" *ngIf="ticket.aiDiagnostic || ticket.aiCauseProbable || ticket.aiSolutionProposee">
                <strong>Traitement IA</strong><br>
                <small *ngIf="ticket.aiDiagnostic"><b>Diagnostic :</b> {{ ticket.aiDiagnostic }}</small><br *ngIf="ticket.aiDiagnostic">
                <small *ngIf="ticket.aiCauseProbable"><b>Cause :</b> {{ ticket.aiCauseProbable }}</small><br *ngIf="ticket.aiCauseProbable">
                <small *ngIf="ticket.aiSolutionProposee"><b>Solution :</b> {{ ticket.aiSolutionProposee }}</small>
              </div>
            </td>
            <td>{{ ticket.clientName }}</td>
            <td><span class="badge">{{ ticket.priority }}</span></td>
            <td>
              <strong>{{ statusLabel(ticket.status) }}</strong><br>
              <small>Créé le : {{ ticket.createdAt | date:'short' }}</small>
            </td>
            <td>
              {{ ticket.assignedTeam }}
              <br *ngIf="ticket.aiRecommendedTeam">
              <small *ngIf="ticket.aiRecommendedTeam">IA : {{ ticket.aiRecommendedTeam }}</small>
            </td>
            <td>
              <span [class.error]="ticket.slaBreached" [class.success]="!ticket.slaBreached">
                {{ ticket.slaBreached ? 'Hors délai SLA' : 'Dans le délai SLA' }}
              </span><br>
              <small>Échéance : {{ ticket.dueAt | date:'short' }}</small>
            </td>
            <td *ngIf="mode !== 'client'">
              <div *ngIf="mode === 'helpdesk'" class="actions">
                <select [(ngModel)]="selectedMember[ticket.id]">
                  <option [ngValue]="''">Technicien</option>
                  <option *ngFor="let u of teamMembers[ticket.assignedTeam] || []" [ngValue]="u.id">{{ u.fullName }}</option>
                </select>
                <button (click)="aiTreat.emit(ticket.id)">Traiter avec IA</button>
                <button (click)="assign.emit({ticketId: ticket.id, teamMemberId: selectedMember[ticket.id]})">Affecter</button>
                <button (click)="changeStatus.emit({ticketId: ticket.id, status: 'IN_PROGRESS', note: 'Ticket pris en charge par le helpdesk/admin'})">Prendre en charge</button>
                <button class="secondary" (click)="changeStatus.emit({ticketId: ticket.id, status: 'RESOLVED', note: 'Ticket marqué comme résolu'})">Résolu</button>
                <button class="secondary" (click)="changeStatus.emit({ticketId: ticket.id, status: 'CLOSED', note: 'Ticket clôturé'})">Clôturer</button>
                <button class="danger" (click)="changeStatus.emit({ticketId: ticket.id, status: 'FORCE_CLOSED', note: 'Clôture forcée'})">Force close</button>
                <button *ngIf="canDelete" class="danger" (click)="deleteTicket.emit(ticket.id)">Supprimer</button>
              </div>
              <div *ngIf="mode === 'team'" class="actions">
                <button (click)="aiTreat.emit(ticket.id)">Traiter avec IA</button>
                <button (click)="changeStatus.emit({ticketId: ticket.id, status: 'IN_PROGRESS', note: 'Ticket en cours de réparation'})">Prendre en charge</button>
                <button (click)="changeStatus.emit({ticketId: ticket.id, status: 'RESOLVED', note: 'Ticket résolu par le technicien'})">Résoudre</button>
                <button class="secondary" (click)="changeStatus.emit({ticketId: ticket.id, status: 'CLOSED', note: 'Ticket clôturé par le technicien'})">Clôturer</button>
                <select [(ngModel)]="selectedStatus[ticket.id]">
                  <option [ngValue]="''">Modifier statut</option>
                  <option value="OPEN">Ouvert</option>
                  <option value="ASSIGNED">Affecté</option>
                  <option value="IN_PROGRESS">En charge</option>
                  <option value="RESOLVED">Résolu</option>
                  <option value="CLOSED">Clôturé</option>
                  <option value="DECLINED">Refusé</option>
                </select>
                <button class="secondary" (click)="updateCustomStatus(ticket.id)">Appliquer</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class TicketListComponent {
  @Input() tickets: Ticket[] = [];
  @Input() teamMembers: Record<string, User[]> = {};
  @Input() title = 'Tickets';
  @Input() mode: 'helpdesk' | 'client' | 'team' = 'client';
  @Input() canDelete = false;
  @Output() assign = new EventEmitter<any>();
  @Output() changeStatus = new EventEmitter<any>();
  @Output() deleteTicket = new EventEmitter<string>();
  @Output() aiTreat = new EventEmitter<string>();
  selectedMember: Record<string, string> = {};
  selectedStatus: Record<string, TicketStatus | ''> = {};

  updateCustomStatus(ticketId: string) {
    const status = this.selectedStatus[ticketId];
    if (!status) return;
    this.changeStatus.emit({ ticketId, status, note: 'Statut modifié manuellement' });
  }

  statusLabel(status: TicketStatus): string {
    const labels: Record<TicketStatus, string> = {
      OPEN: 'Ouvert',
      ASSIGNED: 'Affecté',
      IN_PROGRESS: 'En charge / réparation',
      RESOLVED: 'Résolu',
      CLOSED: 'Clôturé',
      DECLINED: 'Refusé',
      FORCE_CLOSED: 'Clôture forcée'
    };
    return labels[status] || status;
  }
}
