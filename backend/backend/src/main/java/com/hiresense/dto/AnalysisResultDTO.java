package com.hiresense.dto;

import lombok.Builder;
import lombok.Data;
import java.util.List;

@Data
@Builder
public class AnalysisResultDTO {
    private Integer score;
    private String grade;
    private String jobTitle;
    private List<String> matchedKeywords;
    private List<String> missingKeywords;
    private String suggestions;
}