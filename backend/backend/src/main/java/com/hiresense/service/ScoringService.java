package com.hiresense.service;

import com.hiresense.dto.AnalysisResultDTO;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class ScoringService {

    public AnalysisResultDTO analyze(
            String resumeText, String jobDescription, String jobTitle) {

        List<String> jdTokens     = tokenize(jobDescription);
        List<String> resumeTokens = tokenize(resumeText);

        Map<String, Long> jdFreq = jdTokens.stream()
                .collect(Collectors.groupingBy(t -> t, Collectors.counting()));

        long totalWeight = jdFreq.values().stream()
                .mapToLong(Long::longValue).sum();

        long matchedWeight = jdFreq.entrySet().stream()
                .filter(e -> resumeTokens.contains(e.getKey()))
                .mapToLong(Map.Entry::getValue).sum();

        int score = totalWeight == 0 ? 0
                : (int) ((matchedWeight * 100.0) / totalWeight);

        List<String> matched = jdFreq.keySet().stream()
                .filter(resumeTokens::contains)
                .filter(k -> k.length() > 3)
                .distinct()
                .collect(Collectors.toList());

        List<String> missing = jdFreq.entrySet().stream()
                .filter(e -> !resumeTokens.contains(e.getKey()))
                .filter(e -> e.getKey().length() > 3)
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
                .limit(10)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());

        return AnalysisResultDTO.builder()
                .score(score)
                .grade(getGrade(score))
                .jobTitle(jobTitle)
                .matchedKeywords(matched)
                .missingKeywords(missing)
                .suggestions(buildSuggestions(score, missing))
                .build();
    }

    private List<String> tokenize(String text) {
        return Arrays.stream(text.toLowerCase().split("[\\W_]+"))
                .filter(w -> w.length() > 2)
                .distinct()
                .collect(Collectors.toList());
    }

    private String getGrade(int score) {
        if (score >= 80) return "Strong Match";
        if (score >= 60) return "Good Match";
        if (score >= 40) return "Moderate Match";
        return "Low Match";
    }

    private String buildSuggestions(int score, List<String> missing) {
        StringBuilder sb = new StringBuilder();
        if (score >= 80)
            sb.append("Excellent alignment! You are a strong candidate.\n\n");
        else if (score >= 60)
            sb.append("Good match! A few additions will strengthen your application.\n\n");
        else if (score >= 40)
            sb.append("Moderate match. Tailor your resume more closely to this JD.\n\n");
        else
            sb.append("Low match. Significant gaps found — consider upskilling.\n\n");

        if (!missing.isEmpty()) {
            sb.append("Top missing keywords to add:\n");
            missing.stream().limit(5)
                    .forEach(k -> sb.append("  • ").append(k).append("\n"));
        }
        sb.append("\nGeneral tips:\n");
        sb.append("  • Quantify achievements (e.g. improved performance by 30%)\n");
        sb.append("  • Mirror exact phrasing from the job description\n");
        sb.append("  • Keep your skills section updated and role-specific\n");
        return sb.toString();
    }
}