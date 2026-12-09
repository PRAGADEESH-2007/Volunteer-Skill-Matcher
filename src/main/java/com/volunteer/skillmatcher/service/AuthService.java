package com.volunteer.skillmatcher.service;

import com.volunteer.skillmatcher.dto.AuthResponse;
import com.volunteer.skillmatcher.dto.LoginRequest;
import com.volunteer.skillmatcher.dto.RegisterRequest;
import com.volunteer.skillmatcher.entity.OrganizationProfile;
import com.volunteer.skillmatcher.entity.Role;
import com.volunteer.skillmatcher.entity.User;
import com.volunteer.skillmatcher.entity.VolunteerProfile;
import com.volunteer.skillmatcher.exception.BadRequestException;
import com.volunteer.skillmatcher.exception.ResourceNotFoundException;
import com.volunteer.skillmatcher.repository.OrganizationProfileRepository;
import com.volunteer.skillmatcher.repository.UserRepository;
import com.volunteer.skillmatcher.repository.VolunteerProfileRepository;
import com.volunteer.skillmatcher.security.JwtTokenProvider;
import com.volunteer.skillmatcher.security.UserPrincipal;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final VolunteerProfileRepository volunteerProfileRepository;
    private final OrganizationProfileRepository organizationProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;

    public AuthService(UserRepository userRepository,
                       VolunteerProfileRepository volunteerProfileRepository,
                       OrganizationProfileRepository organizationProfileRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtTokenProvider tokenProvider) {
        this.userRepository = userRepository;
        this.volunteerProfileRepository = volunteerProfileRepository;
        this.organizationProfileRepository = organizationProfileRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail().trim().toLowerCase())) {
            throw new BadRequestException("An account with email " + request.getEmail() + " already exists");
        }

        String roleStr = request.getRole() != null ? request.getRole().trim().toUpperCase() : "";
        Role role;
        if ("VOLUNTEER".equals(roleStr) || "ROLE_VOLUNTEER".equals(roleStr)) {
            role = Role.ROLE_VOLUNTEER;
        } else if ("ORGANIZER".equals(roleStr) || "ROLE_ORGANIZER".equals(roleStr)) {
            role = Role.ROLE_ORGANIZER;
        } else {
            throw new BadRequestException("Public registration only allows VOLUNTEER or ORGANIZER roles");
        }

        User user = new User(
                request.getEmail().trim().toLowerCase(),
                passwordEncoder.encode(request.getPassword()),
                request.getFullName().trim(),
                request.getPhoneNumber(),
                role
        );
        user = userRepository.save(user);

        String orgName = null;
        if (role == Role.ROLE_VOLUNTEER) {
            VolunteerProfile vp = new VolunteerProfile(user);
            vp.setHeadline(request.getHeadline() != null ? request.getHeadline() : "Passionate Community Volunteer");
            vp.setLocation(request.getLocation());
            vp.setCity(request.getCity());
            volunteerProfileRepository.save(vp);
        } else if (role == Role.ROLE_ORGANIZER) {
            orgName = request.getOrgName() != null && !request.getOrgName().isBlank()
                    ? request.getOrgName().trim()
                    : request.getFullName() + "'s Organization";
            OrganizationProfile op = new OrganizationProfile(user, orgName);
            op.setLocation(request.getLocation());
            op.setCity(request.getCity());
            organizationProfileRepository.save(op);
        }

        UserPrincipal principal = new UserPrincipal(user);
        String token = tokenProvider.generateToken(principal);

        return new AuthResponse(token, user.getId(), user.getEmail(), user.getFullName(), user.getRole().name(), orgName);
    }

    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail().trim().toLowerCase(),
                        request.getPassword()
                )
        );

        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!user.isEnabled()) {
            throw new BadRequestException("This account has been deactivated by an administrator");
        }

        String token = tokenProvider.generateToken(principal);

        String orgName = null;
        if (user.getRole() == Role.ROLE_ORGANIZER) {
            orgName = organizationProfileRepository.findByUser(user)
                    .map(OrganizationProfile::getOrgName)
                    .orElse(null);
        }

        return new AuthResponse(token, user.getId(), user.getEmail(), user.getFullName(), user.getRole().name(), orgName);
    }

    public User getCurrentAuthenticatedUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
            throw new BadRequestException("User not authenticated");
        }
        UserPrincipal principal = (UserPrincipal) auth.getPrincipal();
        return userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }
}
