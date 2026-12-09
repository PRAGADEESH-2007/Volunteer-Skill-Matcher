package com.volunteer.skillmatcher.service;

import com.volunteer.skillmatcher.dto.MatchBreakdown;
import com.volunteer.skillmatcher.dto.OpportunityResponse;
import com.volunteer.skillmatcher.entity.*;
import com.volunteer.skillmatcher.exception.ResourceNotFoundException;
import com.volunteer.skillmatcher.repository.*;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class OpportunityService {

    private final OpportunityRepository opportunityRepository;
    private final ApplicationRepository applicationRepository;
    private final SavedOpportunityRepository savedOpportunityRepository;
    private final VolunteerProfileRepository volunteerProfileRepository;
    private final MatchingService matchingService;

    public OpportunityService(OpportunityRepository opportunityRepository,
                              ApplicationRepository applicationRepository,
                              SavedOpportunityRepository savedOpportunityRepository,
                              VolunteerProfileRepository volunteerProfileRepository,
                              MatchingService matchingService) {
        this.opportunityRepository = opportunityRepository;
        this.applicationRepository = applicationRepository;
        this.savedOpportunityRepository = savedOpportunityRepository;
        this.volunteerProfileRepository = volunteerProfileRepository;
        this.matchingService = matchingService;
    }

    public List<OpportunityResponse> searchOpportunities(String search, String category, Boolean remote, User user) {
        String s = (search != null && !search.isBlank()) ? search.trim() : null;
        String c = (category != null && !category.isBlank()) ? category.trim() : null;

        List<Opportunity> opps = opportunityRepository.searchPublished(s, c, remote);

        VolunteerProfile profile = (user != null && user.getRole() == Role.ROLE_VOLUNTEER)
                ? volunteerProfileRepository.findByUser(user).orElse(null)
                : null;

        Map<Long, Application> appMap = (user != null && user.getRole() == Role.ROLE_VOLUNTEER)
                ? applicationRepository.findByVolunteerOrderByAppliedAtDesc(user).stream()
                    .collect(Collectors.toMap(a -> a.getOpportunity().getId(), a -> a, (a1, a2) -> a1))
                : Collections.emptyMap();

        Set<Long> savedIds = (user != null && user.getRole() == Role.ROLE_VOLUNTEER)
                ? savedOpportunityRepository.findByUserOrderBySavedAtDesc(user).stream()
                    .map(so -> so.getOpportunity().getId())
                    .collect(Collectors.toSet())
                : Collections.emptySet();

        return opps.stream().map(op -> {
            OpportunityResponse res = OpportunityResponse.fromEntity(op);
            if (profile != null) {
                MatchBreakdown breakdown = matchingService.calculateMatch(profile, op);
                res.setMatchScore(breakdown.getMatchPercentage());
                res.setMatchBreakdown(breakdown);
            }
            if (appMap.containsKey(op.getId())) {
                res.setHasApplied(true);
                res.setApplicationStatus(appMap.get(op.getId()).getStatus());
            }
            res.setSaved(savedIds.contains(op.getId()));
            return res;
        }).collect(Collectors.toList());
    }

    public OpportunityResponse getById(Long id, User user) {
        Opportunity op = opportunityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Opportunity not found with ID: " + id));

        OpportunityResponse res = OpportunityResponse.fromEntity(op);

        if (user != null && user.getRole() == Role.ROLE_VOLUNTEER) {
            VolunteerProfile profile = volunteerProfileRepository.findByUser(user).orElse(null);
            if (profile != null) {
                MatchBreakdown breakdown = matchingService.calculateMatch(profile, op);
                res.setMatchScore(breakdown.getMatchPercentage());
                res.setMatchBreakdown(breakdown);
            }

            applicationRepository.findByOpportunityAndVolunteer(op, user).ifPresent(app -> {
                res.setHasApplied(true);
                res.setApplicationStatus(app.getStatus());
            });

            res.setSaved(savedOpportunityRepository.existsByUserAndOpportunity(user, op));
        }

        return res;
    }

    public List<OpportunityResponse> getFeatured(User user) {
        List<Opportunity> published = opportunityRepository.findByStatus("PUBLISHED");
        VolunteerProfile profile = (user != null && user.getRole() == Role.ROLE_VOLUNTEER)
                ? volunteerProfileRepository.findByUser(user).orElse(null)
                : null;

        List<OpportunityResponse> list = published.stream()
                .limit(6)
                .map(op -> {
                    OpportunityResponse res = OpportunityResponse.fromEntity(op);
                    if (profile != null) {
                        MatchBreakdown bd = matchingService.calculateMatch(profile, op);
                        res.setMatchScore(bd.getMatchPercentage());
                        res.setMatchBreakdown(bd);
                    }
                    return res;
                })
                .collect(Collectors.toList());

        return list;
    }
}
