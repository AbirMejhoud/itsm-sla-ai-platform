export type Role='ADMIN'|'HELPDESK'|'CLIENT'|'TEAM_MEMBER';
export type TeamType='DBA'|'DEVOPS'|'NETWORK'|'SECURITY';
export type TicketPriority='LOW'|'MEDIUM'|'HIGH'|'CRITICAL';
export type TicketStatus='OPEN'|'ASSIGNED'|'IN_PROGRESS'|'RESOLVED'|'CLOSED'|'DECLINED'|'FORCE_CLOSED';
export interface AuthResponse{token:string;id:string;fullName:string;email:string;roles:Role[];team?:TeamType}
export interface User{id:string;fullName:string;email:string;roles:Role[];team?:TeamType;active:boolean}
export interface Ticket{id:string;title:string;description:string;priority:TicketPriority;status:TicketStatus;assignedTeam:TeamType;assignedToUserId?:string;clientId:string;clientName:string;createdAt:string;updatedAt:string;dueAt:string;slaBreached:boolean;aiDiagnostic?:string;aiCauseProbable?:string;aiSolutionProposee?:string;aiRecommendedTeam?:string;aiRecommendedPriority?:string;aiRiskLevel?:string;aiComment?:string}
