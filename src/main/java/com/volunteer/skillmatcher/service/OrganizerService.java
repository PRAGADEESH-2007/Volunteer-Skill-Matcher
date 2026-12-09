package com.volunteer.skillmatcher.service;

import com.volunteer.skillmatcher.dto.*;
import com.volunteer.skillmatcher.entity.*;
import com.volunteer.skillmatcher.exception.BadRequestException;
import com.volunteer.skillmatcher.exception.ResourceNotFoundException;
import com.volunteer.skillmatcher.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class OrganizerService {

    private final OrganizationProfileRepository organizationProfileRepository;
    private final OpportunityRepository opportunityRepository;
    private final ApplicationRepository applicationRepository;
    private final CategoryRepository categoryRepository;
    private final SkillRepository skillRepository;
    private final SystemNotificationRepository notificationRepository;
    private final VolunteerProfileRepository volunteerProfileRepository;

    public OrganizerService(OrganizationProfileRepository organizationProfileRepository,
                            OpportunityRepository opportunityRepository,
                            ApplicationRepository applicationRepository,
                            CategoryRepository categoryRepository,
                            SkillRepository skillRepository,
                            SystemNotificationRepository notificationRepository,
                            VolunteerProfileRepository volunteerProfileRepository) {
        this.organizationProfileRepository = organizationProfileRepository;
        this.opportunityRepository = opportunityRepository;
        this.applicationRepository = applicationRepository;
        this.categoryRepository = categoryRepository;
        this.skillRepository = skillRepository;
        this.notificationRepository = notificationRepository;
        this.volunteerProfileRepository = volunteerProfileRepository;
    }

    public OrganizationProfile getProfile(User user) {
        return organizationProfileRepository.findByUser(user)
                .orElseGet(() -> {
                    OrganizationProfile op = new OrganizationProfile(user, user.getFullName() + "'s Organization");
                    return organizationProfileRepository.save(op);
                });
    }

    @Transactional
    public OrganizationProfile updateProfile(User user, OrganizationProfileRequest req) {
        OrganizationProfile org = getProfile(user);

        if (req.getOrgName() != null && !req.getOrgName().isBlank()) org.setOrgName(req.getOrgName().trim());
        if (req.getMission() != null) org.setMission(req.getMission().trim());
        if (req.getDescription() != null) org.setDescription(req.getDescription().trim());
        if (req.getWebsite() != null) org.setWebsite(req.getWebsite().trim());
        if (req.getContactEmail() != null) org.setContactEmail(req.getContactEmail().trim());
        if (req.getContactPhone() != null) org.setContactPhone(req.getContactPhone().trim());
        if (req.getLocation() != null) org.setLocation(req.getLocation().trim());
        if (req.getCity() != null) org.setCity(req.getCity().trim());
        if (req.getState() != null) org.setState(req.getState().trim());
        if (req.getLogoUrl() != null) org.setLogoUrl(req.getLogoUrl().trim());

        return organizationProfileRepository.save(org);
    }

    public List<OpportunityResponse> getMyOpportunities(User user) {
        OrganizationProfile org = getProfile(user);
        List<Opportunity> list = opportunityRepository.findByOrganization(org);
        return list.stream().map(OpportunityResponse::fromEntity).collect(Collectors.toList());
    }

    @Transactional
    public OpportunityResponse createOpportunity(User user, OpportunityRequest req) {
        OrganizationProfile org = getProfile(user);

        Category category = categoryRepository.findById(req.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with ID: " + req.getCategoryId()));

        Opportunity opp = new Opportunity();
        opp.setOrganization(org);
        opp.setTitle(req.getTitle().trim());
        opp.setDescription(req.getDescription().trim());
        opp.setCategory(category);
        opp.setLocation(req.getLocation() != null ? req.getLocation().trim() : org.getLocation());
        opp.setCity(req.getCity() != null ? req.getCity().trim() : org.getCity());
        opp.setState(req.getState() != null ? req.getState().trim() : org.getState());
        opp.setRemote(req.isRemote());
        opp.setMinExperienceYears(req.getMinExperienceYears() != null ? req.getMinExperienceYears() : 0);
        opp.setStartDate(req.getStartDate());
        opp.setEndDate(req.getEndDate());
        opp.setVolunteersNeeded(req.getVolunteersNeeded() != null && req.getVolunteersNeeded() > 0 ? req.getVolunteersNeeded() : 5);
        opp.setStatus(req.getStatus() != null ? req.getStatus() : "PUBLISHED");
        opp.setUrgency(req.getUrgency() != null ? req.getUrgency() : "MEDIUM");

        if (req.getRequiredSkillIds() != null && !req.getRequiredSkillIds().isEmpty()) {
            Set<Skill> skills = new HashSet<>(skillRepository.findAllById(req.getRequiredSkillIds()));
            opp.setRequiredSkills(skills);
        }

        opp = opportunityRepository.save(opp);
        return OpportunityResponse.fromEntity(opp);
    }

    @Transactional
    public OpportunityResponse updateOpportunity(User user, Long opportunityId, OpportunityRequest req) {
        OrganizationProfile org = getProfile(user);
        Opportunity opp = opportunityRepository.findById(opportunityId)
                .orElseThrow(() -> new ResourceNotFoundException("Opportunity not found"));

        if (!opp.getOrganization().getId().equals(org.getId()) && user.getRole() != Role.ROLE_ADMIN) {
            throw new BadRequestException("You do not own this opportunity");
        }

        if (req.getTitle() != null) opp.setTitle(req.getTitle().trim());
        if (req.getDescription() != null) opp.setDescription(req.getDescription().trim());
        if (req.getCategoryId() != null) {
            Category cat = categoryRepository.findById(req.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
            opp.setCategory(cat);
        }
        if (req.getLocation() != null) opp.setLocation(req.getLocation().trim());
        if (req.getCity() != null) opp.setCity(req.getCity().trim());
        if (req.getState() != null) opp.setState(req.getState().trim());
        opp.setRemote(req.isRemote());
        if (req.getMinExperienceYears() != null) opp.setMinExperienceYears(req.getMinExperienceYears());
        if (req.getStartDate() != null) opp.setStartDate(req.getStartDate());
        if (req.getEndDate() != null) opp.setEndDate(req.getEndDate());
        if (req.getVolunteersNeeded() != null) opp.setVolunteersNeeded(req.getVolunteersNeeded());
        if (req.getStatus() != null) opp.setStatus(req.getStatus());
        if (req.getUrgency() != null) opp.setUrgency(req.getUrgency());

        if (req.getRequiredSkillIds() != null) {
            Set<Skill> skills = new HashSet<>(skillRepository.findAllById(req.getRequiredSkillIds()));
            opp.setRequiredSkills(skills);
        }

        opp = opportunityRepository.save(opp);
        return OpportunityResponse.fromEntity(opp);
    }

    @Transactional
    public OpportunityResponse changeStatus(User user, Long opportunityId, String status) {
        OrganizationProfile org = getProfile(user);
        Opportunity opp = opportunityRepository.findById(opportunityId)
                .orElseThrow(() -> new ResourceNotFoundException("Opportunity not found"));

        if (!opp.getOrganization().getId().equals(org.getId()) && user.getRole() != Role.ROLE_ADMIN) {
            throw new BadRequestException("You do not own this opportunity");
        }

        opp.setStatus(status.toUpperCase());
        opp = opportunityRepository.save(opp);
        return OpportunityResponse.fromEntity(opp);
    }

    @Transactional
    public void deleteOpportunity(User user, Long opportunityId) {
        OrganizationProfile org = getProfile(user);
        Opportunity opp = opportunityRepository.findById(opportunityId)
                .orElseThrow(() -> new ResourceNotFoundException("Opportunity not found"));

        if (!opp.getOrganization().getId().equals(org.getId()) && user.getRole() != Role.ROLE_ADMIN) {
            throw new BadRequestException("You do not own this opportunity");
        }

        opportunityRepository.delete(opp);
    }

    public List<ApplicationResponse> getApplicantsByOpportunity(User user, Long opportunityId) {
        OrganizationProfile org = getProfile(user);
        Opportunity opp = opportunityRepository.findById(opportunityId)
                .orElseThrow(() -> new ResourceNotFoundException("Opportunity not found"));

        if (!opp.getOrganization().getId().equals(org.getId()) && user.getRole() != Role.ROLE_ADMIN) {
            throw new BadRequestException("You do not own this opportunity");
        }

        List<Application> apps = applicationRepository.findByOpportunityOrderByAppliedAtDesc(opp);
        return mapApplicationsToResponses(apps);
    }

    public List<ApplicationResponse> getAllApplicants(User user) {
        OrganizationProfile org = getProfile(user);
        List<Application> apps = applicationRepository.findAllByOrganizationId(org.getId());
        return mapApplicationsToResponses(apps);
    }

    private List<ApplicationResponse> mapApplicationsToResponses(List<Application> apps) {
        return apps.stream().map(a -> {
            ApplicationResponse res = ApplicationResponse.fromEntity(a);
            Optional<VolunteerProfile> vp = volunteerProfileRepository.findByUser(a.getVolunteer());
            vp.ifPresent(p -> {
                res.setVolunteerHeadline(p.getHeadline());
                res.setVolunteerLocation(p.getLocation());
                res.setVolunteerAvailability(p.getAvailability());
                res.setVolunteerSkills(p.getSkills());
            });
            return res;
        }).collect(Collectors.toList());
    }

    @Transactional
    public ApplicationResponse reviewApplicant(User user, Long applicationId, ApplicationReviewRequest req) {
        OrganizationProfile org = getProfile(user);
        Application app = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found"));

        if (!app.getOpportunity().getOrganization().getId().equals(org.getId()) && user.getRole() != Role.ROLE_ADMIN) {
            throw new BadRequestException("You do not own the opportunity for this application");
        }

        String targetStatus = req.getStatus().toUpperCase();
        if (!"ACCEPTED".equals(targetStatus) && !"REJECTED".equals(targetStatus)) {
            throw new BadRequestException("Status must be either ACCEPTED or REJECTED");
        }

        String previousStatus = app.getStatus();
        app.setStatus(targetStatus);
        app.setReviewedAt(LocalDateTime.now());
        app.setReviewNotes(req.getReviewNotes());
        app = applicationRepository.save(app);

        // Update accepted count on opportunity
        Opportunity opp = app.getOpportunity();
        if ("ACCEPTED".equals(targetStatus) && !"ACCEPTED".equals(previousStatus)) {
            opp.setVolunteersAcceptedCount(opp.getVolunteersAcceptedCount() + 1);
            opportunityRepository.save(opp);
        } else if (!"ACCEPTED".equals(targetStatus) && "ACCEPTED".equals(previousStatus)) {
            opp.setVolunteersAcceptedCount(Math.max(0, opp.getVolunteersAcceptedCount() - 1));
            opportunityRepository.save(opp);
        }

        // Notify Volunteer
        String title = "ACCEPTED".equals(targetStatus)
                ? "Congratulations! Application Accepted"
                : "Application Update";
        String message = "ACCEPTED".equals(targetStatus)
                ? org.getOrgName() + " has accepted your application for '" + opp.getTitle() + "'!"
                : "Your application for '" + opp.getTitle() + "' was reviewed and not selected at this time.";

        SystemNotification notif = new SystemNotification(
                app.getVolunteer(),
                title,
                message,
                targetStatus,
                "/volunteer/applications"
        );
        notificationRepository.save(notif);

        return ApplicationResponse.fromEntity(app);
    }

    public OrganizerStatsResponse getStats(User user) {
        OrganizationProfile org = getProfile(user);
        List<Opportunity> opps = opportunityRepository.findByOrganization(org);
        List<Application> apps = applicationRepository.findAllByOrganizationId(org.getId());

        OrganizerStatsResponse stats = new OrganizerStatsResponse();
        stats.setTotalOpportunities(opps.size());
        stats.setActiveOpportunities(opps.stream().filter(o -> "PUBLISHED".equalsIgnoreCase(o.getStatus())).count());
        stats.setTotalApplicants(apps.size());
        stats.setAcceptedVolunteers(apps.stream().filter(a -> "ACCEPTED".equalsIgnoreCase(a.getStatus())).count());
        stats.setPendingReviews(apps.stream().filter(a -> "PENDING".equalsIgnoreCase(a.getStatus())).count());
        stats.setRejectedApplicants(apps.stream().filter(a -> "REJECTED".equalsIgnoreCase(a.getStatus())).count());

        Map<String, Long> statusBreakdown = new HashMap<>();
        statusBreakdown.put("PENDING", stats.getPendingReviews());
        statusBreakdown.put("ACCEPTED", stats.getAcceptedVolunteers());
        statusBreakdown.put("REJECTED", stats.getRejectedApplicants());
        statusBreakdown.put("WITHDRAWN", apps.stream().filter(a -> "WITHDRAWN".equalsIgnoreCase(a.getStatus())).count());
        stats.setStatusBreakdown(statusBreakdown);

        return stats;
    }
}
