package com.example.itsm.controller;

import com.example.itsm.dto.AssignTicketRequest;
import com.example.itsm.dto.CreateTicketRequest;
import com.example.itsm.dto.UpdateTicketStatusRequest;
import com.example.itsm.model.Role;
import com.example.itsm.model.User;
import com.example.itsm.model.Ticket;
import com.example.itsm.service.AuthService;
import com.example.itsm.service.TicketService;
import com.example.itsm.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
public class TicketController {
    private final TicketService tickets;
    private final UserService users;
    private final AuthService auth;

    @GetMapping
    public List<Ticket> list(@RequestHeader(value = "Authorization", required = false) String authorization) {
        User me = users.me(currentEmail(authorization));
        if (me.getRoles().stream().anyMatch(r -> r.name().equals("CLIENT"))) return tickets.findForClient(me.getId());
        if (me.getRoles().stream().anyMatch(r -> r.name().equals("TEAM_MEMBER")) && me.getTeam() != null) return tickets.findForTeam(me.getTeam());
        return tickets.findAll();
    }

    @PostMapping
    public Ticket create(@Valid @RequestBody CreateTicketRequest request,
                         @RequestHeader(value = "Authorization", required = false) String authorization) {
        return tickets.create(request, currentEmail(authorization));
    }

    @PostMapping("/{id}/assign")
    public Ticket assign(@PathVariable String id,
                         @Valid @RequestBody AssignTicketRequest request,
                         @RequestHeader(value = "Authorization", required = false) String authorization) {
        return tickets.assign(id, request, currentEmail(authorization));
    }

    @PatchMapping("/{id}/status")
    public Ticket status(@PathVariable String id,
                         @Valid @RequestBody UpdateTicketStatusRequest request,
                         @RequestHeader(value = "Authorization", required = false) String authorization) {
        return tickets.updateStatus(id, request, currentEmail(authorization));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id,
                       @RequestHeader(value = "Authorization", required = false) String authorization) {
        User me = users.me(currentEmail(authorization));
        boolean isAdmin = me.getRoles().contains(Role.ADMIN);
        if (!isAdmin) throw new RuntimeException("Suppression autorisée uniquement pour l’administrateur");
        tickets.delete(id);
    }

    private String currentEmail(String authorization) {
        if (authorization == null || !authorization.startsWith("Bearer ")) return "admin@itsm.local";
        return auth.emailFromToken(authorization.substring(7));
    }
}
