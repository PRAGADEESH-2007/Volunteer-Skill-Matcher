package com.volunteer.skillmatcher.dto;

import java.util.Map;

public class OrganizerStatsResponse {

    private long totalOpportunities;
    private long activeOpportunities;
    private long totalApplicants;
    private long acceptedVolunteers;
    private long pendingReviews;
    private long rejectedApplicants;
    private Map<String, Long> statusBreakdown;

    public OrganizerStatsResponse() {}

    public long getTotalOpportunities() {
        return totalOpportunities;
    }

    public void setTotalOpportunities(long totalOpportunities) {
        this.totalOpportunities = totalOpportunities;
    }

    public long getActiveOpportunities() {
        return activeOpportunities;
    }

    public void setActiveOpportunities(long activeOpportunities) {
        this.activeOpportunities = activeOpportunities;
    }

    public long getTotalApplicants() {
        return totalApplicants;
    }

    public void setTotalApplicants(long totalApplicants) {
        this.totalApplicants = totalApplicants;
    }

    public long getAcceptedVolunteers() {
        return acceptedVolunteers;
    }

    public void setAcceptedVolunteers(long acceptedVolunteers) {
        this.acceptedVolunteers = acceptedVolunteers;
    }

    public long getPendingReviews() {
        return pendingReviews;
    }

    public void setPendingReviews(long pendingReviews) {
        this.pendingReviews = pendingReviews;
    }

    public long getRejectedApplicants() {
        return rejectedApplicants;
    }

    public void setRejectedApplicants(long rejectedApplicants) {
        this.rejectedApplicants = rejectedApplicants;
    }

    public Map<String, Long> getStatusBreakdown() {
        return statusBreakdown;
    }

    public void setStatusBreakdown(Map<String, Long> statusBreakdown) {
        this.statusBreakdown = statusBreakdown;
    }
}
