package com.volunteer.skillmatcher.dto;

import com.volunteer.skillmatcher.entity.Application;
import com.volunteer.skillmatcher.entity.Skill;

import java.time.LocalDateTime;
import java.util.Set;

public class ApplicationResponse {

    private Long id;
    private Long opportunityId;
    private String opportunityTitle;
    private String organizationName;
    private String organizationLogoUrl;

    // Volunteer details
    private Long volunteerUserId;
    private String volunteerName;
    private String volunteerEmail;
    private String volunteerPhone;
    private String volunteerHeadline;
    private String volunteerLocation;
    private String volunteerAvailability;
    private Set<Skill> volunteerSkills;

    // Application data
    private String status;
    private String coverNote;
    private String availabilityNote;
    private Double matchScore;
    private LocalDateTime appliedAt;
    private LocalDateTime reviewedAt;
    private String reviewNotes;

    public ApplicationResponse() {}

    public static ApplicationResponse fromEntity(Application app) {
        ApplicationResponse resp = new ApplicationResponse();
        resp.setId(app.getId());
        if (app.getOpportunity() != null) {
            resp.setOpportunityId(app.getOpportunity().getId());
            resp.setOpportunityTitle(app.getOpportunity().getTitle());
            if (app.getOpportunity().getOrganization() != null) {
                resp.setOrganizationName(app.getOpportunity().getOrganization().getOrgName());
                resp.setOrganizationLogoUrl(app.getOpportunity().getOrganization().getLogoUrl());
            }
        }
        if (app.getVolunteer() != null) {
            resp.setVolunteerUserId(app.getVolunteer().getId());
            resp.setVolunteerName(app.getVolunteer().getFullName());
            resp.setVolunteerEmail(app.getVolunteer().getEmail());
            resp.setVolunteerPhone(app.getVolunteer().getPhoneNumber());
        }
        resp.setStatus(app.getStatus());
        resp.setCoverNote(app.getCoverNote());
        resp.setAvailabilityNote(app.getAvailabilityNote());
        resp.setMatchScore(app.getMatchScore());
        resp.setAppliedAt(app.getAppliedAt());
        resp.setReviewedAt(app.getReviewedAt());
        resp.setReviewNotes(app.getReviewNotes());
        return resp;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getOpportunityId() {
        return opportunityId;
    }

    public void setOpportunityId(Long opportunityId) {
        this.opportunityId = opportunityId;
    }

    public String getOpportunityTitle() {
        return opportunityTitle;
    }

    public void setOpportunityTitle(String opportunityTitle) {
        this.opportunityTitle = opportunityTitle;
    }

    public String getOrganizationName() {
        return organizationName;
    }

    public void setOrganizationName(String organizationName) {
        this.organizationName = organizationName;
    }

    public String getOrganizationLogoUrl() {
        return organizationLogoUrl;
    }

    public void setOrganizationLogoUrl(String organizationLogoUrl) {
        this.organizationLogoUrl = organizationLogoUrl;
    }

    public Long getVolunteerUserId() {
        return volunteerUserId;
    }

    public void setVolunteerUserId(Long volunteerUserId) {
        this.volunteerUserId = volunteerUserId;
    }

    public String getVolunteerName() {
        return volunteerName;
    }

    public void setVolunteerName(String volunteerName) {
        this.volunteerName = volunteerName;
    }

    public String getVolunteerEmail() {
        return volunteerEmail;
    }

    public void setVolunteerEmail(String volunteerEmail) {
        this.volunteerEmail = volunteerEmail;
    }

    public String getVolunteerPhone() {
        return volunteerPhone;
    }

    public void setVolunteerPhone(String volunteerPhone) {
        this.volunteerPhone = volunteerPhone;
    }

    public String getVolunteerHeadline() {
        return volunteerHeadline;
    }

    public void setVolunteerHeadline(String volunteerHeadline) {
        this.volunteerHeadline = volunteerHeadline;
    }

    public String getVolunteerLocation() {
        return volunteerLocation;
    }

    public void setVolunteerLocation(String volunteerLocation) {
        this.volunteerLocation = volunteerLocation;
    }

    public String getVolunteerAvailability() {
        return volunteerAvailability;
    }

    public void setVolunteerAvailability(String volunteerAvailability) {
        this.volunteerAvailability = volunteerAvailability;
    }

    public Set<Skill> getVolunteerSkills() {
        return volunteerSkills;
    }

    public void setVolunteerSkills(Set<Skill> volunteerSkills) {
        this.volunteerSkills = volunteerSkills;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getCoverNote() {
        return coverNote;
    }

    public void setCoverNote(String coverNote) {
        this.coverNote = coverNote;
    }

    public String getAvailabilityNote() {
        return availabilityNote;
    }

    public void setAvailabilityNote(String availabilityNote) {
        this.availabilityNote = availabilityNote;
    }

    public Double getMatchScore() {
        return matchScore;
    }

    public void setMatchScore(Double matchScore) {
        this.matchScore = matchScore;
    }

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }

    public void setAppliedAt(LocalDateTime appliedAt) {
        this.appliedAt = appliedAt;
    }

    public LocalDateTime getReviewedAt() {
        return reviewedAt;
    }

    public void setReviewedAt(LocalDateTime reviewedAt) {
        this.reviewedAt = reviewedAt;
    }

    public String getReviewNotes() {
        return reviewNotes;
    }

    public void setReviewNotes(String reviewNotes) {
        this.reviewNotes = reviewNotes;
    }
}
