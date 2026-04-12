package com.hiresense.controller;

import com.hiresense.dto.AnalysisResultDTO;
import com.hiresense.model.AnalysisResult;
import com.hiresense.model.Resume;
import com.hiresense.model.User;
import com.hiresense.repository.AnalysisResultRepository;
import com.hiresense.repository.ResumeRepository;
import com.hiresense.repository.UserRepository;
import com.hiresense.service.ResumeParseService;
import com.hiresense.service.ScoringService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.security.Principal;

@RestController
@RequestMapping("/api/analyze")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
@Slf4j
public class AnalyzerController {

    private final ResumeParseService parseService;
    private final ScoringService scoringService;
    private final ResumeRepository resumeRepository;
    private final AnalysisResultRepository analysisResultRepository;
    private final UserRepository userRepository;

    @PostMapping
    public ResponseEntity<?> analyze(
            @RequestParam("resume") MultipartFile file,
            @RequestParam("jobTitle") String jobTitle,
            @RequestParam("jobDescription") String jobDescription,
            Principal principal) {

        try {
            // Validate inputs
            if (file == null || file.isEmpty()) {
                log.warn("Empty file uploaded");
                return ResponseEntity.badRequest().body("Resume file cannot be empty");
            }

            if (jobTitle == null || jobTitle.isBlank()) {
                log.warn("Job title is missing");
                return ResponseEntity.badRequest().body("Job title cannot be empty");
            }

            if (jobDescription == null || jobDescription.isBlank()) {
                log.warn("Job description is missing");
                return ResponseEntity.badRequest().body("Job description cannot be empty");
            }

            if (principal == null || principal.getName() == null) {
                log.error("Principal not found in request");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
            }

            // Extract resume text
            String text = parseService.extractText(file);

            if (text == null || text.isBlank()) {
                log.warn("Failed to extract text from resume");
                return ResponseEntity.badRequest().body("Could not extract text from resume file");
            }

            // Get user
            User user = userRepository.findByEmail(principal.getName())
                    .orElseThrow(() -> {
                        log.error("User not found: {}", principal.getName());
                        return new RuntimeException("User not found");
                    });

            // Save resume
            Resume resume = new Resume();
            resume.setFileName(file.getOriginalFilename());
            resume.setRawText(text);
            resume.setSkills(String.join(", ", parseService.extractSkills(text)));
            resume.setUser(user);
            resumeRepository.save(resume);

            // Analyze resume
            AnalysisResultDTO result = scoringService.analyze(text, jobDescription, jobTitle);

            // Save analysis result
            AnalysisResult saved = new AnalysisResult();
            saved.setResume(resume);
            saved.setJobTitle(jobTitle);
            saved.setJobDescription(jobDescription);
            saved.setScore(result.getScore());
            saved.setMatchedKeywords(String.join(", ", result.getMatchedKeywords()));
            saved.setMissingKeywords(String.join(", ", result.getMissingKeywords()));
            saved.setSuggestions(result.getSuggestions());
            analysisResultRepository.save(saved);

            log.info("Analysis completed successfully for user: {}", principal.getName());
            return ResponseEntity.ok(result);

        } catch (IOException e) {
            log.error("IOException while processing resume: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error processing resume file: " + e.getMessage());
        } catch (Exception e) {
            log.error("Unexpected error during analysis: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("An unexpected error occurred: " + e.getMessage());
        }
    }
}