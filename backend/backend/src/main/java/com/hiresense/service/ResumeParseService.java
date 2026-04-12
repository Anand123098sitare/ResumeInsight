package com.hiresense.service;

import lombok.extern.slf4j.Slf4j;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.usermodel.XWPFParagraph;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Slf4j
public class ResumeParseService {

    private static final List<String> SKILL_LIST = Arrays.asList(
            "Java", "Spring Boot", "Spring MVC", "Spring Security",
            "Hibernate", "JPA", "REST", "Microservices", "Maven", "Gradle",
            "Python", "Django", "Flask", "JavaScript", "TypeScript",
            "React", "Angular", "Vue", "SQL", "PostgreSQL", "MySQL",
            "MongoDB", "Redis", "Docker", "Kubernetes", "AWS", "Azure",
            "GCP", "Git", "CI/CD", "Jenkins", "GitHub Actions",
            "Linux", "Kafka", "RabbitMQ", "GraphQL"
    );

    public String extractText(MultipartFile file) throws IOException {
        try {
            if (file == null || file.isEmpty()) {
                throw new IllegalArgumentException("File is empty or null");
            }

            String filename = file.getOriginalFilename();
            if (filename == null || filename.isBlank()) {
                throw new IllegalArgumentException("File name is null or blank");
            }

            String lowerFilename = filename.toLowerCase();

            if (lowerFilename.endsWith(".pdf")) {
                return extractFromPdf(file);
            } else if (lowerFilename.endsWith(".docx")) {
                return extractFromDocx(file);
            } else {
                throw new IllegalArgumentException("Only PDF and DOCX files are supported. Received: " + filename);
            }
        } catch (IOException e) {
            log.error("IO Error extracting text from file: {}", e.getMessage(), e);
            throw e;
        } catch (Exception e) {
            log.error("Error extracting text: {}", e.getMessage(), e);
            throw new IOException("Failed to extract text from file: " + e.getMessage(), e);
        }
    }

    private String extractFromPdf(MultipartFile file) throws IOException {
        try (PDDocument doc = PDDocument.load(file.getInputStream())) {
            if (doc == null) {
                throw new IOException("Failed to load PDF document");
            }
            String text = new PDFTextStripper().getText(doc);
            if (text == null || text.isBlank()) {
                log.warn("Extracted empty text from PDF");
            }
            return text;
        } catch (IOException e) {
            log.error("Error extracting text from PDF: {}", e.getMessage(), e);
            throw e;
        }
    }

    private String extractFromDocx(MultipartFile file) throws IOException {
        try (XWPFDocument doc = new XWPFDocument(file.getInputStream())) {
            if (doc == null) {
                throw new IOException("Failed to load DOCX document");
            }
            String text = doc.getParagraphs().stream()
                    .map(XWPFParagraph::getText)
                    .collect(Collectors.joining("\n"));
            if (text == null || text.isBlank()) {
                log.warn("Extracted empty text from DOCX");
            }
            return text;
        } catch (IOException e) {
            log.error("Error extracting text from DOCX: {}", e.getMessage(), e);
            throw e;
        }
    }

    public List<String> extractSkills(String text) {
        try {
            if (text == null || text.isBlank()) {
                log.warn("Text is null or blank, returning empty skill list");
                return List.of();
            }

            List<String> skills = SKILL_LIST.stream()
                    .filter(s -> text.toLowerCase().contains(s.toLowerCase()))
                    .collect(Collectors.toList());

            log.debug("Extracted {} skills from resume", skills.size());
            return skills;
        } catch (Exception e) {
            log.error("Error extracting skills: {}", e.getMessage(), e);
            return List.of();
        }
    }
}