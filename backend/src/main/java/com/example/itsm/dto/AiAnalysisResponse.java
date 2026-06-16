package com.example.itsm.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class AiAnalysisResponse {
    private String diagnostic;
    private String causeProbable;
    private String solutionProposee;
    private String recommendedTeam;
    private String recommendedPriority;
    private String riskLevel;
    private String comment;
}
