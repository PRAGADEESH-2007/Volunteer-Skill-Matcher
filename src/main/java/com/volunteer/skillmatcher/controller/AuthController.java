package com.volunteer.skillmatcher.controller;

import com.volunteer.skillmatcher.dto.AuthResponse;
import com.volunteer.skillmatcher.dto.LoginRequest;
import com.volunteer.skillmatcher.dto.RegisterRequest;
import com.volunteer.skillmatcher.entity.OrganizationProfile;
import com.volunteer.skillmatcher.entity.Role;
import com.volunteer.skillmatcher.entity.User;
import com.volunteer.skillmatcher.entity.VolunteerProfile;
import com.volunteer.skillmatcher.repository.OrganizationProfileRepository;
import com.volunteer.skillmatcher.repository.VolunteerProfileRepository;
import com.volunteer.skillmatcher.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final VolunteerProfileRepository volunteerProfileRepository;
    private final OrganizationProfileRepository organizationProfileRepository;

    public AuthController(AuthService authService,
                          VolunteerProfileRepository volunteerProfileRepository,
                          OrganizationProfileRepository organizationProfileRepository) {
        this.authService = authService;
        this.volunteerProfileRepository = volunteerProfileRepository;
        this.organizationProfileRepository = organizationProfileRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    public ResponseEntity<Map<String, Object>> getCurrentUser() {
        User user = authService.getCurrentAuthenticatedUser();
        Map<String, Object> resp = new HashMap<>();
        resp.put("id", user.getId());
        resp.put("email", user.getEmail());
        resp.put("fullName", user.getFullName());
        resp.put("phoneNumber", user.getPhoneNumber());
        resp.put("role", user.getRole().name());
        resp.put("enabled", user.isEnabled());

        if (user.getRole() == Role.ROLE_VOLUNTEER) {
            VolunteerProfile vp = volunteerProfileRepository.findByUser(user).orElse(null);
            resp.put("volunteerProfile", vp);
        } else if (user.getRole() == Role.ROLE_ORGANIZER) {
            OrganizationProfile op = organizationProfileRepository.findByUser(user).orElse(null);
            resp.put("organizationProfile", op);
        }

        return ResponseEntity.ok(resp);
    }
}
