package com.example.itsm.controller;

import com.example.itsm.dto.AiAnalysisResponse;
import com.example.itsm.dto.AiMonitoringStats;
import com.example.itsm.model.Ticket;
import com.example.itsm.service.AiAssistantService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AiAssistantController {
    private final AiAssistantService ai;

    @PostMapping("/analyze")
    public AiAnalysisResponse analyze(@RequestBody Map<String, String> payload) {
        return ai.analyze(payload.getOrDefault("title", ""), payload.getOrDefault("description", ""));
    }

    @PostMapping("/tickets/{id}/treat")
    public Ticket treatIncident(@PathVariable String id) {
        return ai.analyzeTicket(id);
    }

    @GetMapping("/monitoring")
    public AiMonitoringStats monitoring() {
        return ai.stats();
    }
}
