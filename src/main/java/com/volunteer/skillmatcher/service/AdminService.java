package com.volunteer.skillmatcher.service;

import com.volunteer.skillmatcher.dto.AdminStatsResponse;
import com.volunteer.skillmatcher.dto.OpportunityResponse;
import com.volunteer.skillmatcher.entity.*;
import com.volunteer.skillmatcher.exception.BadRequestException;
import com.volunteer.skillmatcher.exception.ResourceNotFoundException;
import com.volunteer.skillmatcher.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final OpportunityRepository opportunityRepository;
    private final ApplicationRepository applicationRepository;
    private final CategoryRepository categoryRepository;
    private final VolunteerProfileRepository volunteerProfileRepository;
    private final OrganizationProfileRepository organizationProfileRepository;

    public AdminService(UserRepository userRepository,
                        OpportunityRepository opportunityRepository,
                        ApplicationRepository applicationRepository,
                        CategoryRepository categoryRepository,
                        VolunteerProfileRepository volunteerProfileRepository,
                        OrganizationProfileRepository organizationProfileRepository) {
        this.userRepository = userRepository;
        this.opportunityRepository = opportunityRepository;
        this.applicationRepository = applicationRepository;
        this.categoryRepository = categoryRepository;
        this.volunteerProfileRepository = volunteerProfileRepository;
        this.organizationProfileRepository = organizationProfileRepository;
    }

    public AdminStatsResponse getPlatformStats() {
        AdminStatsResponse stats = new AdminStatsResponse();
        stats.setTotalUsers(userRepository.count());
        stats.setTotalVolunteers(userRepository.countByRole(Role.ROLE_VOLUNTEER));
        stats.setTotalOrganizers(userRepository.countByRole(Role.ROLE_ORGANIZER));
        stats.setTotalOpportunities(opportunityRepository.count());
        stats.setActiveOpportunities(opportunityRepository.countByStatus("PUBLISHED"));
        stats.setTotalApplications(applicationRepository.count());
        stats.setAcceptedApplications(applicationRepository.countByStatus("ACCEPTED"));
        stats.setPendingApplications(applicationRepository.countByStatus("PENDING"));

        Map<String, Long> roleDist = new HashMap<>();
        roleDist.put("VOLUNTEER", stats.getTotalVolunteers());
        roleDist.put("ORGANIZER", stats.getTotalOrganizers());
        roleDist.put("ADMIN", userRepository.countByRole(Role.ROLE_ADMIN));
        stats.setRoleDistribution(roleDist);

        Map<String, Long> catDist = new HashMap<>();
        for (Category cat : categoryRepository.findAll()) {
            long count = opportunityRepository.searchPublished(null, cat.getName(), null).size();
            catDist.put(cat.getName(), count);
        }
        stats.setCategoryDistribution(catDist);

        return stats;
    }

    public List<Map<String, Object>> getAllUsers() {
        return userRepository.findAll().stream().map(u -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id", u.getId());
            map.put("email", u.getEmail());
            map.put("fullName", u.getFullName());
            map.put("phoneNumber", u.getPhoneNumber());
            map.put("role", u.getRole().name());
            map.put("enabled", u.isEnabled());
            map.put("createdAt", u.getCreatedAt());

            if (u.getRole() == Role.ROLE_VOLUNTEER) {
                volunteerProfileRepository.findByUser(u).ifPresent(vp -> {
                    map.put("headline", vp.getHeadline());
                    map.put("location", vp.getLocation());
                    map.put("skillsCount", vp.getSkills().size());
                });
            } else if (u.getRole() == Role.ROLE_ORGANIZER) {
                organizationProfileRepository.findByUser(u).ifPresent(op -> {
                    map.put("orgName", op.getOrgName());
                    map.put("verified", op.isVerified());
                    map.put("location", op.getLocation());
                });
            }
            return map;
        }).collect(Collectors.toList());
    }

    @Transactional
    public boolean toggleUserStatus(Long userId, User adminUser) {
        if (adminUser.getId().equals(userId)) {
            throw new BadRequestException("Administrators cannot deactivate their own account");
        }

        User target = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        target.setEnabled(!target.isEnabled());
        userRepository.save(target);
        return target.isEnabled();
    }

    public List<OpportunityResponse> getAllOpportunities() {
        return opportunityRepository.findAll().stream()
                .map(OpportunityResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public OpportunityResponse moderateOpportunity(Long opportunityId, String status) {
        Opportunity opp = opportunityRepository.findById(opportunityId)
                .orElseThrow(() -> new ResourceNotFoundException("Opportunity not found with ID: " + opportunityId));

        opp.setStatus(status.toUpperCase());
        opp = opportunityRepository.save(opp);
        return OpportunityResponse.fromEntity(opp);
    }

    @Transactional
    public void deleteOpportunity(Long opportunityId) {
        Opportunity opp = opportunityRepository.findById(opportunityId)
                .orElseThrow(() -> new ResourceNotFoundException("Opportunity not found with ID: " + opportunityId));
        opportunityRepository.delete(opp);
    }
}
