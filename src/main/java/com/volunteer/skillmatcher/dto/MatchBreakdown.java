package com.volunteer.skillmatcher.dto;

import java.util.ArrayList;
import java.util.List;

public class MatchBreakdown {

    private double matchPercentage;
    private String matchLevel; // EXCELLENT (>=85), GREAT (>=70), GOOD (>=50), MODERATE (<50)
    private List<String> matchingSkills = new ArrayList<>();
    private List<String> missingSkills = new ArrayList<>();
    private boolean categoryMatched;
    private boolean locationMatched;
    private boolean availabilityMatched;
    private List<String> reasons = new ArrayList<>();

    public MatchBreakdown() {}

    public double getMatchPercentage() {
        return matchPercentage;
    }

    public void setMatchPercentage(double matchPercentage) {
        this.matchPercentage = matchPercentage;
    }

    public String getMatchLevel() {
        return matchLevel;
    }

    public void setMatchLevel(String matchLevel) {
        this.matchLevel = matchLevel;
    }

    public List<String> getMatchingSkills() {
        return matchingSkills;
    }

    public void setMatchingSkills(List<String> matchingSkills) {
        this.matchingSkills = matchingSkills;
    }

    public List<String> getMissingSkills() {
        return missingSkills;
    }

    public void setMissingSkills(List<String> missingSkills) {
        this.missingSkills = missingSkills;
    }

    public boolean isCategoryMatched() {
        return categoryMatched;
    }

    public void setCategoryMatched(boolean categoryMatched) {
        this.categoryMatched = categoryMatched;
    }

    public boolean isLocationMatched() {
        return locationMatched;
    }

    public void setLocationMatched(boolean locationMatched) {
        this.locationMatched = locationMatched;
    }

    public boolean isAvailabilityMatched() {
        return availabilityMatched;
    }

    public void setAvailabilityMatched(boolean availabilityMatched) {
        this.availabilityMatched = availabilityMatched;
    }

    public List<String> getReasons() {
        return reasons;
    }

    public void setReasons(List<String> reasons) {
        this.reasons = reasons;
    }
}
