package com.example.itsm.model;
import lombok.*; import java.time.LocalDateTime;
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TicketAction { private LocalDateTime at; private String actorEmail; private String action; private String note; }
