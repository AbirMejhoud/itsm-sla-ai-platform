package com.example.itsm.service;

import com.example.itsm.dto.AiAnalysisResponse;
import com.example.itsm.dto.AiMonitoringStats;
import com.example.itsm.model.Ticket;
import com.example.itsm.model.TicketPriority;
import com.example.itsm.model.TicketStatus;
import com.example.itsm.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AiAssistantService {
    private final TicketRepository repo;

    public AiAnalysisResponse analyze(String title, String description) {
        String text = ((title == null ? "" : title) + " " + (description == null ? "" : description)).toLowerCase();

        String team = "DEVOPS";
        String priority = "MEDIUM";
        String risk = "Moyen";
        String diagnostic = "L’incident nécessite une vérification technique pour identifier le service concerné.";
        String cause = "Cause non confirmée. Les informations du ticket sont insuffisantes pour établir une cause unique.";
        String solution = "Vérifier les logs applicatifs, contrôler l’état du service concerné, puis affecter le ticket à l’équipe technique adaptée.";

        if (containsAny(text, "mongo", "mongodb", "database", "base de données", "db", "collection", "requête", "sql")) {
            team = "DBA";
            diagnostic = "Incident lié à la base de données ou à l’accès aux données.";
            cause = "MongoDB peut être arrêté, inaccessible, mal configuré ou une requête peut échouer.";
            solution = "Vérifier le service MongoDB, contrôler l’URI de connexion, tester l’accès à la base, consulter les logs backend et relancer le service si nécessaire.";
        } else if (containsAny(text, "vpn", "réseau", "reseau", "network", "connexion", "wifi", "dns", "ip", "ping")) {
            team = "NETWORK";
            diagnostic = "Incident lié à la connectivité réseau ou à l’accès distant.";
            cause = "Problème possible de VPN, DNS, adresse IP, pare-feu ou indisponibilité réseau.";
            solution = "Tester la connexion, vérifier le VPN, contrôler DNS/IP, faire un ping vers le service et escalader à l’équipe réseau si l’accès reste impossible.";
        } else if (containsAny(text, "sécurité", "securite", "security", "attaque", "virus", "malware", "mot de passe", "authentification", "jwt", "token", "login")) {
            team = "SECURITY";
            diagnostic = "Incident lié à la sécurité, l’authentification ou les accès utilisateurs.";
            cause = "Token JWT invalide, tentative de connexion suspecte, mot de passe incorrect ou droit d’accès mal configuré.";
            solution = "Vérifier les logs d’authentification, contrôler les rôles utilisateur, réinitialiser l’accès si nécessaire et bloquer toute activité suspecte.";
        } else if (containsAny(text, "angular", "frontend", "interface", "page", "bouton", "affichage", "component", "composant")) {
            team = "DEVOPS";
            diagnostic = "Incident lié à l’interface frontend ou au déploiement Angular.";
            cause = "Build Angular non relancé, composant non chargé, route incorrecte ou cache navigateur.";
            solution = "Sauvegarder le fichier, relancer Angular avec npm start ou npx ng serve, vérifier la route, vider le cache et contrôler la console navigateur.";
        } else if (containsAny(text, "spring", "backend", "api", "port 8080", "erreur 500", "tomcat", "maven")) {
            team = "DEVOPS";
            diagnostic = "Incident lié au backend Spring Boot ou à une API indisponible.";
            cause = "Le backend peut être arrêté, le port 8080 peut être occupé ou une exception peut bloquer l’API.";
            solution = "Relancer le backend avec mvn spring-boot:run, vérifier le port 8080, lire les logs Spring Boot et tester l’API avec Postman.";
        }

        if (containsAny(text, "critique", "down", "indisponible", "bloqué", "bloque", "urgent", "production", "hors service")) {
            priority = "CRITICAL";
            risk = "Élevé";
        } else if (containsAny(text, "erreur", "lent", "incident", "impossible", "échec", "echec")) {
            priority = "HIGH";
            risk = "Moyen";
        } else if (containsAny(text, "mineur", "information", "demande")) {
            priority = "LOW";
            risk = "Faible";
        }

        String comment = "Diagnostic IA : " + diagnostic + " Cause probable : " + cause + " Solution proposée : " + solution + " Équipe recommandée : " + team + ".";

        return AiAnalysisResponse.builder()
                .diagnostic(diagnostic)
                .causeProbable(cause)
                .solutionProposee(solution)
                .recommendedTeam(team)
                .recommendedPriority(priority)
                .riskLevel(risk)
                .comment(comment)
                .build();
    }

    public Ticket analyzeTicket(String ticketId) {
        Ticket ticket = repo.findById(ticketId).orElseThrow(() -> new RuntimeException("Ticket introuvable"));
        AiAnalysisResponse analysis = analyze(ticket.getTitle(), ticket.getDescription());

        ticket.setAiDiagnostic(analysis.getDiagnostic());
        ticket.setAiCauseProbable(analysis.getCauseProbable());
        ticket.setAiSolutionProposee(analysis.getSolutionProposee());
        ticket.setAiRecommendedTeam(analysis.getRecommendedTeam());
        ticket.setAiRecommendedPriority(analysis.getRecommendedPriority());
        ticket.setAiRiskLevel(analysis.getRiskLevel());
        ticket.setAiComment(analysis.getComment());
        ticket.setUpdatedAt(LocalDateTime.now());

        return repo.save(ticket);
    }

    public AiMonitoringStats stats() {
        List<Ticket> tickets = repo.findAll();
        long open = tickets.stream()
                .filter(t -> t.getStatus() == TicketStatus.OPEN || t.getStatus() == TicketStatus.ASSIGNED || t.getStatus() == TicketStatus.IN_PROGRESS)
                .count();
        long critical = tickets.stream().filter(t -> t.getPriority() == TicketPriority.CRITICAL).count();
        long breached = tickets.stream().filter(Ticket::isSlaBreached).count();
        long risk = tickets.stream()
                .filter(t -> t.getDueAt() != null && !t.isSlaBreached() && t.getDueAt().isBefore(LocalDateTime.now().plusHours(1)))
                .count();

        String recommendation = breached > 0
                ? "Des SLA sont dépassés. Escalade immédiate recommandée."
                : risk > 0
                ? "Certains tickets risquent de dépasser le SLA."
                : "Situation SLA stable.";

        return AiMonitoringStats.builder()
                .totalTickets(tickets.size())
                .openTickets(open)
                .criticalTickets(critical)
                .slaBreachedTickets(breached)
                .slaRiskTickets(risk)
                .recommendation(recommendation)
                .build();
    }

    private boolean containsAny(String text, String... keywords) {
        for (String keyword : keywords) {
            if (text.contains(keyword)) return true;
        }
        return false;
    }
}
