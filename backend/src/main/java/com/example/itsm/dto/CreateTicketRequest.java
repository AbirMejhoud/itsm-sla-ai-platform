package com.example.itsm.dto; import com.example.itsm.model.*; import jakarta.validation.constraints.*; import lombok.*;
@Getter @Setter public class CreateTicketRequest { @NotBlank private String title; @NotBlank private String description; @NotNull private TicketPriority priority; @NotNull private TeamType assignedTeam; @NotBlank private String clientId; }
