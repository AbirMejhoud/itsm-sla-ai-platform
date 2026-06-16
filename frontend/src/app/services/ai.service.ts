import { Injectable } from '@angular/core';
import { ApiService } from '../core/api.service';
import { Ticket } from '../models/models';

export interface AiStats{totalTickets:number;openTickets:number;criticalTickets:number;slaBreachedTickets:number;slaRiskTickets:number;recommendation:string}
export interface AiAnalysis{diagnostic:string;causeProbable:string;solutionProposee:string;recommendedTeam:string;recommendedPriority:string;riskLevel:string;comment:string}

@Injectable({providedIn:'root'})
export class AiService{
  constructor(private api:ApiService){}
  monitoring(){return this.api.get<AiStats>('/ai/monitoring')}
  analyze(title:string,description:string){return this.api.post<AiAnalysis>('/ai/analyze',{title,description})}
  treatTicket(ticketId:string){return this.api.post<Ticket>(`/ai/tickets/${ticketId}/treat`,{})}
}
