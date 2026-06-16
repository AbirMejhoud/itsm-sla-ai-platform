import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AiService, AiStats } from '../../services/ai.service';

@Component({
  selector:'app-ai-monitoring',
  standalone:true,
  imports:[CommonModule],
  template:`
    <div class="container">
      <div class="card"><h2>Assistant IA - Monitoring SLA</h2></div>
      <div class="stats" style="margin-top:18px" *ngIf="stats">
        <div class="card"><h3>{{stats.totalTickets}}</h3><p>Total tickets</p></div>
        <div class="card"><h3>{{stats.openTickets}}</h3><p>Tickets ouverts</p></div>
        <div class="card"><h3>{{stats.criticalTickets}}</h3><p>Tickets critiques</p></div>
        <div class="card"><h3>{{stats.slaBreachedTickets}}</h3><p>SLA dépassés</p></div>
        <div class="card"><h3>{{stats.slaRiskTickets}}</h3><p>Tickets à risque</p></div>
      </div>
      <div class="card" style="margin-top:18px" *ngIf="stats"><h3>Recommandation IA</h3><p>{{stats.recommendation}}</p></div>
    </div>`
})
export class AiMonitoringComponent implements OnInit{
  stats?:AiStats;
  constructor(private ai:AiService){}
  ngOnInit(){this.ai.monitoring().subscribe(data=>this.stats=data)}
}
