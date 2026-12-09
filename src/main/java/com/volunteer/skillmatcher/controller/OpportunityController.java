package com.volunteer.skillmatcher.controller;

import com.volunteer.skillmatcher.dto.OpportunityResponse;
import com.volunteer.skillmatcher.entity.User;
import com.volunteer.skillmatcher.service.AuthService;
import com.volunteer.skillmatcher.service.OpportunityService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/opportunities/public")
public class OpportunityController {

    private final OpportunityService opportunityService;
    private final AuthService authService;

    public OpportunityController(OpportunityService opportunityService, AuthService authService) {
        this.opportunityService = opportunityService;
        this.authService = authService;
    }

    private User getOptionalUser() {
        try {
            return authService.getCurrentAuthenticatedUser();
        } catch (Exception e) {
            return null;
        }
    }

    @GetMapping
    public ResponseEntity<List<OpportunityResponse>> search(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Boolean remote) {
        User user = getOptionalUser();
        return ResponseEntity.ok(opportunityService.searchOpportunities(search, category, remote, user));
    }

    @GetMapping("/{id}")
    public ResponseEntity<OpportunityResponse> getById(@PathVariable Long id) {
        User user = getOptionalUser();
        return ResponseEntity.ok(opportunityService.getById(id, user));
    }

    @GetMapping("/featured")
    public ResponseEntity<List<OpportunityResponse>> getFeatured() {
        User user = getOptionalUser();
        return ResponseEntity.ok(opportunityService.getFeatured(user));
    }
}
