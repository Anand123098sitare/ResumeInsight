package com.hiresense.controller;

import com.hiresense.model.AnalysisResult;
import com.hiresense.model.User;
import com.hiresense.repository.AnalysisResultRepository;
import com.hiresense.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
@Slf4j
public class ReportController {

    private final AnalysisResultRepository analysisResultRepository;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<?> getAll(Principal principal) {
        try {
            if (principal == null || principal.getName() == null) {
                log.error("Principal not found in request");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body("User not authenticated");
            }

            User user = userRepository.findByEmail(principal.getName())
                    .orElseThrow(() -> {
                        log.error("User not found: {}", principal.getName());
                        return new RuntimeException("User not found");
                    });

            List<AnalysisResult> results = analysisResultRepository
                    .findByResumeUserIdOrderByAnalyzedAtDesc(user.getId());

            log.info("Retrieved {} reports for user: {}", results.size(), principal.getName());
            return ResponseEntity.ok(results);

        } catch (Exception e) {
            log.error("Error retrieving reports: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to retrieve reports: " + e.getMessage());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id) {
        try {
            if (id == null || id <= 0) {
                return ResponseEntity.badRequest().body("Invalid report ID");
            }

            return analysisResultRepository.findById(id)
                    .map(result -> {
                        log.info("Retrieved report with ID: {}", id);
                        return ResponseEntity.ok((Object) result);
                    })
                    .orElseGet(() -> {
                        log.warn("Report not found with ID: {}", id);
                        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                                .body("Report not found");
                    });

        } catch (Exception e) {
            log.error("Error retrieving report: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to retrieve report: " + e.getMessage());
        }
    }
}