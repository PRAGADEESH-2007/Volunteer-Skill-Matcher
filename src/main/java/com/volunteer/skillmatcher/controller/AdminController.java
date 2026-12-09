package com.volunteer.skillmatcher.controller;

import com.volunteer.skillmatcher.dto.AdminStatsResponse;
import com.volunteer.skillmatcher.dto.OpportunityResponse;
import com.volunteer.skillmatcher.entity.User;
import com.volunteer.skillmatcher.service.AdminService;
import com.volunteer.skillmatcher.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;
    private final AuthService authService;

    public AdminController(AdminService adminService, AuthService authService) {
        this.adminService = adminService;
        this.authService = authService;
    }

    @GetMapping("/stats")
    public ResponseEntity<AdminStatsResponse> getStats() {
        return ResponseEntity.ok(adminService.getPlatformStats());
    }

    @GetMapping("/users")
    public ResponseEntity<List<Map<String, Object>>> getAllUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @PutMapping("/users/{id}/toggle-status")
    public ResponseEntity<Map<String, Object>> toggleUserStatus(@PathVariable Long id) {
        User adminUser = authService.getCurrentAuthenticatedUser();
        boolean active = adminService.toggleUserStatus(id, adminUser);
        Map<String, Object> resp = new HashMap<>();
        resp.put("userId", id);
        resp.put("active", active);
        resp.put("message", active ? "User account activated" : "User account deactivated");
        return ResponseEntity.ok(resp);
    }

    @GetMapping("/opportunities")
    public ResponseEntity<List<OpportunityResponse>> getAllOpportunities() {
        return ResponseEntity.ok(adminService.getAllOpportunities());
    }

    @PatchMapping("/opportunities/{id}/status")
    public ResponseEntity<OpportunityResponse> moderateOpportunity(
            @PathVariable Long id,
            @RequestParam String status) {
        return ResponseEntity.ok(adminService.moderateOpportunity(id, status));
    }

    @DeleteMapping("/opportunities/{id}")
    public ResponseEntity<Map<String, String>> deleteOpportunity(@PathVariable Long id) {
        adminService.deleteOpportunity(id);
        Map<String, String> resp = new HashMap<>();
        resp.put("message", "Opportunity successfully deleted by admin");
        return ResponseEntity.ok(resp);
    }
}
