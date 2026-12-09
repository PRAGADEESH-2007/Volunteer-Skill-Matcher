package com.volunteer.skillmatcher.dto;

public class VolunteerStatsResponse {

    private long totalApplications;
    private long pendingApplications;
    private long acceptedApplications;
    private long rejectedApplications;
    private long savedOpportunitiesCount;
    private int hoursContributed;

    public VolunteerStatsResponse() {}

    public long getTotalApplications() {
        return totalApplications;
    }

    public void setTotalApplications(long totalApplications) {
        this.totalApplications = totalApplications;
    }

    public long getPendingApplications() {
        return pendingApplications;
    }

    public void setPendingApplications(long pendingApplications) {
        this.pendingApplications = pendingApplications;
    }

    public long getAcceptedApplications() {
        return acceptedApplications;
    }

    public void setAcceptedApplications(long acceptedApplications) {
        this.acceptedApplications = acceptedApplications;
    }

    public long getRejectedApplications() {
        return rejectedApplications;
    }

    public void setRejectedApplications(long rejectedApplications) {
        this.rejectedApplications = rejectedApplications;
    }

    public long getSavedOpportunitiesCount() {
        return savedOpportunitiesCount;
    }

    public void setSavedOpportunitiesCount(long savedOpportunitiesCount) {
        this.savedOpportunitiesCount = savedOpportunitiesCount;
    }

    public int getHoursContributed() {
        return hoursContributed;
    }

    public void setHoursContributed(int hoursContributed) {
        this.hoursContributed = hoursContributed;
    }
}
