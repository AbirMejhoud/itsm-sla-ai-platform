package com.example.itsm.config;

import com.example.itsm.dto.CreateTicketRequest;
import com.example.itsm.model.*;
import com.example.itsm.repository.TicketRepository;
import com.example.itsm.repository.UserRepository;
import com.example.itsm.service.TicketService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Set;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
    private final UserRepository userRepository;
    private final TicketRepository ticketRepository;
    private final TicketService ticketService;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return;

        User admin = save("Abir Admin", "admin@itsm.local", "Admin123!", Set.of(Role.ADMIN, Role.HELPDESK), null);
        save("Sara Helpdesk", "helpdesk@itsm.local", "Helpdesk123!", Set.of(Role.HELPDESK), null);

        User client1 = save("Client Demo", "client@itsm.local", "Client123!", Set.of(Role.CLIENT), null);
        User client2 = save("Hajar Client", "hajar.client@itsm.local", "Client123!", Set.of(Role.CLIENT), null);
        User client3 = save("Omar Client", "omar.client@itsm.local", "Client123!", Set.of(Role.CLIENT), null);
        User client4 = save("Nora Client", "nora.client@itsm.local", "Client123!", Set.of(Role.CLIENT), null);

        save("Nadia DBA", "dba@itsm.local", "Team123!", Set.of(Role.TEAM_MEMBER), TeamType.DBA);
        save("Karim DBA", "karim.dba@itsm.local", "Team123!", Set.of(Role.TEAM_MEMBER), TeamType.DBA);
        save("Yassine DevOps", "devops@itsm.local", "Team123!", Set.of(Role.TEAM_MEMBER), TeamType.DEVOPS);
        save("Amine DevOps", "amine.devops@itsm.local", "Team123!", Set.of(Role.TEAM_MEMBER), TeamType.DEVOPS);
        save("Imane Network", "network@itsm.local", "Team123!", Set.of(Role.TEAM_MEMBER), TeamType.NETWORK);
        save("Mehdi Network", "mehdi.network@itsm.local", "Team123!", Set.of(Role.TEAM_MEMBER), TeamType.NETWORK);
        save("Sara Security", "security@itsm.local", "Team123!", Set.of(Role.TEAM_MEMBER), TeamType.SECURITY);
        save("Youssef Security", "youssef.security@itsm.local", "Team123!", Set.of(Role.TEAM_MEMBER), TeamType.SECURITY);

        seedTicket("Base de données MongoDB inaccessible", "MongoDB ne répond plus depuis le dashboard client.", TicketPriority.CRITICAL, TeamType.DBA, client1.getId());
        seedTicket("Erreur pipeline déploiement", "Le service frontend ne se déploie pas correctement.", TicketPriority.HIGH, TeamType.DEVOPS, client2.getId());
        seedTicket("Problème connexion VPN", "Impossible d'accéder au réseau interne via VPN.", TicketPriority.MEDIUM, TeamType.NETWORK, client3.getId());
        seedTicket("Alerte sécurité compte suspect", "Tentatives de connexion suspectes détectées.", TicketPriority.HIGH, TeamType.SECURITY, client4.getId());
    }

    private User save(String fullName, String email, String password, Set<Role> roles, TeamType team) {
        return userRepository.save(User.builder()
                .fullName(fullName)
                .email(email)
                .password(encoder.encode(password))
                .roles(roles)
                .team(team)
                .active(true)
                .build());
    }

    private void seedTicket(String title, String description, TicketPriority priority, TeamType team, String clientId) {
        CreateTicketRequest request = new CreateTicketRequest();
        request.setTitle(title);
        request.setDescription(description);
        request.setPriority(priority);
        request.setAssignedTeam(team);
        request.setClientId(clientId);
        ticketService.create(request, "admin@itsm.local");
    }
}
