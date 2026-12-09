package com.volunteer.skillmatcher.controller;

import com.volunteer.skillmatcher.dto.*;
import com.volunteer.skillmatcher.entity.User;
import com.volunteer.skillmatcher.entity.VolunteerProfile;
import com.volunteer.skillmatcher.service.AuthService;
import com.volunteer.skillmatcher.service.VolunteerService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/volunteer")
public class VolunteerController {

    private final VolunteerService volunteerService;
    private final AuthService authService;

    public VolunteerController(VolunteerService volunteerService, AuthService authService) {
        this.volunteerService = volunteerService;
        this.authService = authService;
    }

    @GetMapping("/profile")
    public ResponseEntity<VolunteerProfile> getProfile() {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(volunteerService.getProfile(user));
    }

    @PutMapping("/profile")
    public ResponseEntity<VolunteerProfile> updateProfile(@RequestBody VolunteerProfileRequest request) {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(volunteerService.updateProfile(user, request));
    }

    @GetMapping("/matches")
    public ResponseEntity<List<OpportunityResponse>> getMatches() {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(volunteerService.getPersonalizedMatches(user));
    }

    @GetMapping("/applications")
    public ResponseEntity<List<ApplicationResponse>> getApplications() {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(volunteerService.getMyApplications(user));
    }

    @PostMapping("/applications")
    public ResponseEntity<ApplicationResponse> apply(@Valid @RequestBody ApplicationRequest request) {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(volunteerService.apply(user, request));
    }

    @PutMapping("/applications/{id}/withdraw")
    public ResponseEntity<Map<String, String>> withdraw(@PathVariable Long id) {
        User user = authService.getCurrentAuthenticatedUser();
        volunteerService.withdrawApplication(user, id);
        Map<String, String> resp = new HashMap<>();
        resp.put("message", "Application successfully withdrawn");
        return ResponseEntity.ok(resp);
    }

    @PostMapping("/saved/{opportunityId}")
    public ResponseEntity<Map<String, Object>> toggleSave(@PathVariable Long opportunityId) {
        User user = authService.getCurrentAuthenticatedUser();
        boolean saved = volunteerService.toggleSave(user, opportunityId);
        Map<String, Object> resp = new HashMap<>();
        resp.put("saved", saved);
        resp.put("message", saved ? "Opportunity saved to bookmarks" : "Opportunity removed from bookmarks");
        return ResponseEntity.ok(resp);
    }

    @GetMapping("/saved")
    public ResponseEntity<List<OpportunityResponse>> getSaved() {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(volunteerService.getSavedOpportunities(user));
    }

    @GetMapping("/stats")
    public ResponseEntity<VolunteerStatsResponse> getStats() {
        User user = authService.getCurrentAuthenticatedUser();
        return ResponseEntity.ok(volunteerService.getStats(user));
    }
}
