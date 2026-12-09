package com.volunteer.skillmatcher.controller;

import com.volunteer.skillmatcher.dto.*;
import com.volunteer.skillmatcher.entity.OrganizationProfile;
import com.volunteer.skillmatcher.entity.User;
import com.volunteer.skillmatcher.service.AuthService;
import com.volunteer.skillmatcher.service.OrganizerService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/organizer")
public class OrganizerController {

    private final OrganizerService organizerService;
    private final AuthService authService;

    public OrganizerController(OrganizerService organizerService, AuthService authService) {
        this.organizerService = organizerService;
        this.authService = authService;
    }

    @GetMapping("/profile")
    public ResponseEntity<OrganizationProfile> getProfile() {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(organizerService.getProfile(user));
    }

    @PutMapping("/profile")
    public ResponseEntity<OrganizationProfile> updateProfile(@RequestBody OrganizationProfileRequest request) {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(organizerService.updateProfile(user, request));
    }

    @GetMapping("/opportunities")
    public ResponseEntity<List<OpportunityResponse>> getMyOpportunities() {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(organizerService.getMyOpportunities(user));
    }

    @PostMapping("/opportunities")
    public ResponseEntity<OpportunityResponse> createOpportunity(@Valid @RequestBody OpportunityRequest request) {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(organizerService.createOpportunity(user, request));
    }

    @PutMapping("/opportunities/{id}")
    public ResponseEntity<OpportunityResponse> updateOpportunity(
            @PathVariable Long id,
            @Valid @RequestBody OpportunityRequest request) {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(organizerService.updateOpportunity(user, id, request));
    }

    @PatchMapping("/opportunities/{id}/status")
    public ResponseEntity<OpportunityResponse> changeStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(organizerService.changeStatus(user, id, status));
    }

    @DeleteMapping("/opportunities/{id}")
    public ResponseEntity<Map<String, String>> deleteOpportunity(@PathVariable Long id) {
        User user = authService.getCurrentAuthenticatedUser();
        organizerService.deleteOpportunity(user, id);
        Map<String, String> resp = new HashMap<>();
        resp.put("message", "Opportunity successfully deleted");
        return ResponseEntity.ok(resp);
    }

    @GetMapping("/opportunities/{id}/applicants")
    public ResponseEntity<List<ApplicationResponse>> getApplicantsByOpportunity(@PathVariable Long id) {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(organizerService.getApplicantsByOpportunity(user, id));
    }

    @GetMapping("/applicants")
    public ResponseEntity<List<ApplicationResponse>> getAllApplicants() {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(organizerService.getAllApplicants(user));
    }

    @PutMapping("/applications/{id}/review")
    public ResponseEntity<ApplicationResponse> reviewApplicant(
            @PathVariable Long id,
            @Valid @RequestBody ApplicationReviewRequest request) {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(organizerService.reviewApplicant(user, id, request));
    }

    @GetMapping("/stats")
    public ResponseEntity<OrganizerStatsResponse> getStats() {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(organizerService.getStats(user));
    }
}
