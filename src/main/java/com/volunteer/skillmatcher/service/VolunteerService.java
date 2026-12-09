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
public class VolunteerService {

    private final VolunteerProfileRepository volunteerProfileRepository;
    private final OpportunityRepository opportunityRepository;
    private final ApplicationRepository applicationRepository;
    private final SavedOpportunityRepository savedOpportunityRepository;
    private final SkillRepository skillRepository;
    private final CategoryRepository categoryRepository;
    private final MatchingService matchingService;
    private final SystemNotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public VolunteerService(VolunteerProfileRepository volunteerProfileRepository,
                            OpportunityRepository opportunityRepository,
                            ApplicationRepository applicationRepository,
                            SavedOpportunityRepository savedOpportunityRepository,
                            SkillRepository skillRepository,
                            CategoryRepository categoryRepository,
                            MatchingService matchingService,
                            SystemNotificationRepository notificationRepository,
                            UserRepository userRepository) {
        this.volunteerProfileRepository = volunteerProfileRepository;
        this.opportunityRepository = opportunityRepository;
        this.applicationRepository = applicationRepository;
        this.savedOpportunityRepository = savedOpportunityRepository;
        this.skillRepository = skillRepository;
        this.categoryRepository = categoryRepository;
        this.matchingService = matchingService;
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    public VolunteerProfile getProfile(User user) {
        return volunteerProfileRepository.findByUser(user)
                .orElseGet(() -> {
                    VolunteerProfile vp = new VolunteerProfile(user);
                    return volunteerProfileRepository.save(vp);
                });
    }

    @Transactional
    public VolunteerProfile updateProfile(User user, VolunteerProfileRequest req) {
        VolunteerProfile profile = getProfile(user);

        if (req.getFullName() != null && !req.getFullName().isBlank()) {
            user.setFullName(req.getFullName().trim());
        }
        if (req.getPhoneNumber() != null) {
            user.setPhoneNumber(req.getPhoneNumber().trim());
        }
        userRepository.save(user);

        if (req.getHeadline() != null) profile.setHeadline(req.getHeadline().trim());
        if (req.getBio() != null) profile.setBio(req.getBio().trim());
        if (req.getLocation() != null) profile.setLocation(req.getLocation().trim());
        if (req.getCity() != null) profile.setCity(req.getCity().trim());
        if (req.getState() != null) profile.setState(req.getState().trim());
        if (req.getAvailability() != null) profile.setAvailability(req.getAvailability().trim());
        if (req.getHoursContributed() != null) profile.setHoursContributed(req.getHoursContributed());
        if (req.getProfileImageUrl() != null) profile.setProfileImageUrl(req.getProfileImageUrl().trim());

        if (req.getSkillIds() != null) {
            Set<Skill> skills = new HashSet<>(skillRepository.findAllById(req.getSkillIds()));
            profile.setSkills(skills);
        }

        if (req.getInterestCategoryIds() != null) {
            Set<Category> categories = new HashSet<>(categoryRepository.findAllById(req.getInterestCategoryIds()));
            profile.setInterests(categories);
        }

        return volunteerProfileRepository.save(profile);
    }

    public List<OpportunityResponse> getPersonalizedMatches(User user) {
        VolunteerProfile profile = getProfile(user);
        List<Opportunity> published = opportunityRepository.findByStatus("PUBLISHED");

        // Map applications and saved
        Map<Long, Application> appMap = applicationRepository.findByVolunteerOrderByAppliedAtDesc(user).stream()
                .collect(Collectors.toMap(a -> a.getOpportunity().getId(), a -> a, (a1, a2) -> a1));
        Set<Long> savedIds = savedOpportunityRepository.findByUserOrderBySavedAtDesc(user).stream()
                .map(s -> s.getOpportunity().getId())
                .collect(Collectors.toSet());

        List<OpportunityResponse> matchedResponses = new ArrayList<>();

        for (Opportunity opp : published) {
            OpportunityResponse resp = OpportunityResponse.fromEntity(opp);
            MatchBreakdown breakdown = matchingService.calculateMatch(profile, opp);
            resp.setMatchScore(breakdown.getMatchPercentage());
            resp.setMatchBreakdown(breakdown);

            Application app = appMap.get(opp.getId());
            if (app != null) {
                resp.setHasApplied(true);
                resp.setApplicationStatus(app.getStatus());
            } else {
                resp.setHasApplied(false);
            }
            resp.setSaved(savedIds.contains(opp.getId()));
            matchedResponses.add(resp);
        }

        // Sort by match score descending
        matchedResponses.sort(Comparator.comparingDouble(OpportunityResponse::getMatchScore).reversed());
        return matchedResponses;
    }

    public List<ApplicationResponse> getMyApplications(User user) {
        List<Application> apps = applicationRepository.findByVolunteerOrderByAppliedAtDesc(user);
        VolunteerProfile profile = getProfile(user);

        return apps.stream().map(a -> {
            ApplicationResponse res = ApplicationResponse.fromEntity(a);
            res.setVolunteerHeadline(profile.getHeadline());
            res.setVolunteerLocation(profile.getLocation());
            res.setVolunteerAvailability(profile.getAvailability());
            res.setVolunteerSkills(profile.getSkills());
            return res;
        }).collect(Collectors.toList());
    }

    @Transactional
    public ApplicationResponse apply(User user, ApplicationRequest req) {
        Opportunity opp = opportunityRepository.findById(req.getOpportunityId())
                .orElseThrow(() -> new ResourceNotFoundException("Opportunity not found"));

        if (!"PUBLISHED".equalsIgnoreCase(opp.getStatus())) {
            throw new BadRequestException("This opportunity is currently closed or in draft status");
        }

        if (applicationRepository.existsByOpportunityAndVolunteer(opp, user)) {
            throw new BadRequestException("You have already submitted an application for this opportunity");
        }

        VolunteerProfile profile = getProfile(user);
        MatchBreakdown breakdown = matchingService.calculateMatch(profile, opp);

        Application application = new Application(
                opp,
                user,
                req.getCoverNote(),
                req.getAvailabilityNote(),
                breakdown.getMatchPercentage()
        );

        application = applicationRepository.save(application);

        // Notify organization owner
        if (opp.getOrganization() != null && opp.getOrganization().getUser() != null) {
            SystemNotification notif = new SystemNotification(
                    opp.getOrganization().getUser(),
                    "New Application: " + opp.getTitle(),
                    user.getFullName() + " applied for '" + opp.getTitle() + "' (Match score: " + breakdown.getMatchPercentage() + "%)",
                    "APPLICATION",
                    "/organizer/applicants"
            );
            notificationRepository.save(notif);
        }

        ApplicationResponse res = ApplicationResponse.fromEntity(application);
        res.setVolunteerHeadline(profile.getHeadline());
        res.setVolunteerSkills(profile.getSkills());
        return res;
    }

    @Transactional
    public void withdrawApplication(User user, Long applicationId) {
        Application app = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found"));

        if (!app.getVolunteer().getId().equals(user.getId())) {
            throw new BadRequestException("You do not have permission to withdraw this application");
        }

        if ("ACCEPTED".equalsIgnoreCase(app.getStatus())) {
            throw new BadRequestException("Cannot withdraw an application that has already been accepted. Please contact the organizer directly.");
        }

        app.setStatus("WITHDRAWN");
        applicationRepository.save(app);
    }

    @Transactional
    public boolean toggleSave(User user, Long opportunityId) {
        Opportunity opp = opportunityRepository.findById(opportunityId)
                .orElseThrow(() -> new ResourceNotFoundException("Opportunity not found"));

        Optional<SavedOpportunity> existing = savedOpportunityRepository.findByUserAndOpportunity(user, opp);
        if (existing.isPresent()) {
            savedOpportunityRepository.delete(existing.get());
            return false; // un-saved
        } else {
            savedOpportunityRepository.save(new SavedOpportunity(user, opp));
            return true; // saved
        }
    }

    public List<OpportunityResponse> getSavedOpportunities(User user) {
        List<SavedOpportunity> saved = savedOpportunityRepository.findByUserOrderBySavedAtDesc(user);
        VolunteerProfile profile = getProfile(user);

        return saved.stream().map(s -> {
            OpportunityResponse res = OpportunityResponse.fromEntity(s.getOpportunity());
            MatchBreakdown breakdown = matchingService.calculateMatch(profile, s.getOpportunity());
            res.setMatchScore(breakdown.getMatchPercentage());
            res.setMatchBreakdown(breakdown);
            res.setSaved(true);
            return res;
        }).collect(Collectors.toList());
    }

    public VolunteerStatsResponse getStats(User user) {
        List<Application> apps = applicationRepository.findByVolunteerOrderByAppliedAtDesc(user);
        VolunteerProfile profile = getProfile(user);

        VolunteerStatsResponse stats = new VolunteerStatsResponse();
        stats.setTotalApplications(apps.size());
        stats.setPendingApplications(apps.stream().filter(a -> "PENDING".equalsIgnoreCase(a.getStatus())).count());
        stats.setAcceptedApplications(apps.stream().filter(a -> "ACCEPTED".equalsIgnoreCase(a.getStatus())).count());
        stats.setRejectedApplications(apps.stream().filter(a -> "REJECTED".equalsIgnoreCase(a.getStatus())).count());
        stats.setSavedOpportunitiesCount(savedOpportunityRepository.findByUserOrderBySavedAtDesc(user).size());
        stats.setHoursContributed(profile.getHoursContributed() != null ? profile.getHoursContributed() : 0);
        return stats;
    }
}
