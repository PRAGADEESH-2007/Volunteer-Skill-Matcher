package com.volunteer.skillmatcher.service;

import com.volunteer.skillmatcher.dto.MatchBreakdown;
import com.volunteer.skillmatcher.entity.Category;
import com.volunteer.skillmatcher.entity.Opportunity;
import com.volunteer.skillmatcher.entity.Skill;
import com.volunteer.skillmatcher.entity.VolunteerProfile;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class MatchingService {

    /**
     * Computes the intelligent matching score and detailed breakdown between
     * a volunteer profile and an opportunity.
     */
    public MatchBreakdown calculateMatch(VolunteerProfile volunteer, Opportunity opportunity) {
        MatchBreakdown breakdown = new MatchBreakdown();
        if (volunteer == null || opportunity == null) {
            breakdown.setMatchPercentage(0.0);
            breakdown.setMatchLevel("MODERATE");
            return breakdown;
        }

        double score = 0.0;
        List<String> reasons = new ArrayList<>();

        // 1. Skill Overlap (Weight: 55%)
        Set<Skill> required = opportunity.getRequiredSkills();
        Set<Skill> volunteerSkills = volunteer.getSkills();

        Set<String> volunteerSkillNames = volunteerSkills.stream()
                .map(s -> s.getName().toLowerCase())
                .collect(Collectors.toSet());

        List<String> matched = new ArrayList<>();
        List<String> missing = new ArrayList<>();

        if (required == null || required.isEmpty()) {
            score += 55.0;
            reasons.add("Open to all skill levels (no mandatory skills required)");
        } else {
            for (Skill req : required) {
                if (volunteerSkillNames.contains(req.getName().toLowerCase())) {
                    matched.add(req.getName());
                } else {
                    missing.add(req.getName());
                }
            }
            double skillRatio = (double) matched.size() / required.size();
            double skillScore = skillRatio * 55.0;
            score += skillScore;

            if (!matched.isEmpty()) {
                reasons.add("Matches " + matched.size() + " of " + required.size() + " required skills (" + String.join(", ", matched) + ")");
            }
            if (!missing.isEmpty()) {
                reasons.add("Opportunity also seeks: " + String.join(", ", missing));
            }
        }
        breakdown.setMatchingSkills(matched);
        breakdown.setMissingSkills(missing);

        // 2. Cause Interest / Category Alignment (Weight: 20%)
        Category oppCat = opportunity.getCategory();
        boolean categoryMatched = false;
        if (oppCat != null && volunteer.getInterests() != null) {
            categoryMatched = volunteer.getInterests().stream()
                    .anyMatch(cat -> cat.getName().equalsIgnoreCase(oppCat.getName()));
        }
        breakdown.setCategoryMatched(categoryMatched);
        if (categoryMatched) {
            score += 20.0;
            reasons.add("Directly aligns with your interest in " + oppCat.getName());
        }

        // 3. Location & Remote Flexibility (Weight: 15%)
        boolean locationMatched = false;
        if (opportunity.isRemote()) {
            score += 15.0;
            locationMatched = true;
            reasons.add("Virtual / Remote opportunity fits from anywhere");
        } else {
            String vCity = volunteer.getCity() != null ? volunteer.getCity().trim().toLowerCase() : "";
            String vState = volunteer.getState() != null ? volunteer.getState().trim().toLowerCase() : "";
            String oCity = opportunity.getCity() != null ? opportunity.getCity().trim().toLowerCase() : "";
            String oState = opportunity.getState() != null ? opportunity.getState().trim().toLowerCase() : "";

            if (!oCity.isEmpty() && oCity.equalsIgnoreCase(vCity)) {
                score += 15.0;
                locationMatched = true;
                reasons.add("Local event located in your city (" + opportunity.getCity() + ")");
            } else if (!oState.isEmpty() && oState.equalsIgnoreCase(vState)) {
                score += 10.0;
                locationMatched = true;
                reasons.add("Located within your state (" + opportunity.getState() + ")");
            } else {
                score += 3.0; // partial base
                reasons.add("On-site in " + (opportunity.getCity() != null ? opportunity.getCity() : "specified location"));
            }
        }
        breakdown.setLocationMatched(locationMatched);

        // 4. Availability Compatibility (Weight: 10%)
        String vAvail = volunteer.getAvailability() != null ? volunteer.getAvailability().toUpperCase() : "FLEXIBLE";
        boolean availMatched = false;
        if ("FLEXIBLE".equalsIgnoreCase(vAvail)) {
            score += 10.0;
            availMatched = true;
            reasons.add("Your flexible availability accommodates this schedule");
        } else {
            score += 7.0;
            availMatched = true;
            reasons.add("Your schedule preference (" + vAvail + ") is compatible");
        }
        breakdown.setAvailabilityMatched(availMatched);

        // Round to 1 decimal place
        double finalScore = Math.min(100.0, Math.round(score * 10.0) / 10.0);
        breakdown.setMatchPercentage(finalScore);

        if (finalScore >= 85.0) {
            breakdown.setMatchLevel("EXCELLENT");
        } else if (finalScore >= 70.0) {
            breakdown.setMatchLevel("GREAT");
        } else if (finalScore >= 50.0) {
            breakdown.setMatchLevel("GOOD");
        } else {
            breakdown.setMatchLevel("MODERATE");
        }

        breakdown.setReasons(reasons);
        return breakdown;
    }
}
