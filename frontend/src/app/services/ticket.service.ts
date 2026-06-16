import { Injectable } from '@angular/core';
import { ApiService } from '../core/api.service';
import { Ticket } from '../models/models';

@Injectable({providedIn:'root'})
export class TicketService{
  constructor(private api:ApiService){}
  list(){return this.api.get<Ticket[]>('/tickets')}
  create(payload:unknown){return this.api.post<Ticket>('/tickets',payload)}
  assign(id:string,payload:unknown){return this.api.post<Ticket>(`/tickets/${id}/assign`,payload)}
  updateStatus(id:string,payload:unknown){return this.api.patch<Ticket>(`/tickets/${id}/status`,payload)}
  delete(id:string){return this.api.delete<void>(`/tickets/${id}`)}
}
