package com.volunteer.skillmatcher.dto;

import com.volunteer.skillmatcher.entity.Category;
import com.volunteer.skillmatcher.entity.Opportunity;
import com.volunteer.skillmatcher.entity.Skill;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Set;

public class OpportunityResponse {

    private Long id;
    private Long organizationId;
    private String organizationName;
    private String organizationLogoUrl;
    private String organizationCity;
    private String organizationState;
    private boolean organizationVerified;

    private String title;
    private String description;
    private Category category;
    private String location;
    private String city;
    private String state;
    private boolean isRemote;

    private Set<Skill> requiredSkills;
    private Integer minExperienceYears;
    private LocalDate startDate;
    private LocalDate endDate;
    private Integer volunteersNeeded;
    private Integer volunteersAcceptedCount;
    private String status;
    private String urgency;
    private LocalDateTime createdAt;

    // Personalized volunteer fields
    private Double matchScore;
    private MatchBreakdown matchBreakdown;
    private boolean hasApplied;
    private String applicationStatus;
    private boolean isSaved;

    public OpportunityResponse() {}

    public static OpportunityResponse fromEntity(Opportunity op) {
        OpportunityResponse resp = new OpportunityResponse();
        resp.setId(op.getId());
        if (op.getOrganization() != null) {
            resp.setOrganizationId(op.getOrganization().getId());
            resp.setOrganizationName(op.getOrganization().getOrgName());
            resp.setOrganizationLogoUrl(op.getOrganization().getLogoUrl());
            resp.setOrganizationCity(op.getOrganization().getCity());
            resp.setOrganizationState(op.getOrganization().getState());
            resp.setOrganizationVerified(op.getOrganization().isVerified());
        }
        resp.setTitle(op.getTitle());
        resp.setDescription(op.getDescription());
        resp.setCategory(op.getCategory());
        resp.setLocation(op.getLocation());
        resp.setCity(op.getCity());
        resp.setState(op.getState());
        resp.setRemote(op.isRemote());
        resp.setRequiredSkills(op.getRequiredSkills());
        resp.setMinExperienceYears(op.getMinExperienceYears());
        resp.setStartDate(op.getStartDate());
        resp.setEndDate(op.getEndDate());
        resp.setVolunteersNeeded(op.getVolunteersNeeded());
        resp.setVolunteersAcceptedCount(op.getVolunteersAcceptedCount());
        resp.setStatus(op.getStatus());
        resp.setUrgency(op.getUrgency());
        resp.setCreatedAt(op.getCreatedAt());
        return resp;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getOrganizationId() {
        return organizationId;
    }

    public void setOrganizationId(Long organizationId) {
        this.organizationId = organizationId;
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

    public String getOrganizationCity() {
        return organizationCity;
    }

    public void setOrganizationCity(String organizationCity) {
        this.organizationCity = organizationCity;
    }

    public String getOrganizationState() {
        return organizationState;
    }

    public void setOrganizationState(String organizationState) {
        this.organizationState = organizationState;
    }

    public boolean isOrganizationVerified() {
        return organizationVerified;
    }

    public void setOrganizationVerified(boolean organizationVerified) {
        this.organizationVerified = organizationVerified;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public boolean isRemote() {
        return isRemote;
    }

    public void setRemote(boolean remote) {
        isRemote = remote;
    }

    public Set<Skill> getRequiredSkills() {
        return requiredSkills;
    }

    public void setRequiredSkills(Set<Skill> requiredSkills) {
        this.requiredSkills = requiredSkills;
    }

    public Integer getMinExperienceYears() {
        return minExperienceYears;
    }

    public void setMinExperienceYears(Integer minExperienceYears) {
        this.minExperienceYears = minExperienceYears;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public Integer getVolunteersNeeded() {
        return volunteersNeeded;
    }

    public void setVolunteersNeeded(Integer volunteersNeeded) {
        this.volunteersNeeded = volunteersNeeded;
    }

    public Integer getVolunteersAcceptedCount() {
        return volunteersAcceptedCount;
    }

    public void setVolunteersAcceptedCount(Integer volunteersAcceptedCount) {
        this.volunteersAcceptedCount = volunteersAcceptedCount;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getUrgency() {
        return urgency;
    }

    public void setUrgency(String urgency) {
        this.urgency = urgency;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public Double getMatchScore() {
        return matchScore;
    }

    public void setMatchScore(Double matchScore) {
        this.matchScore = matchScore;
    }

    public MatchBreakdown getMatchBreakdown() {
        return matchBreakdown;
    }

    public void setMatchBreakdown(MatchBreakdown matchBreakdown) {
        this.matchBreakdown = matchBreakdown;
    }

    public boolean isHasApplied() {
        return hasApplied;
    }

    public void setHasApplied(boolean hasApplied) {
        this.hasApplied = hasApplied;
    }

    public String getApplicationStatus() {
        return applicationStatus;
    }

    public void setApplicationStatus(String applicationStatus) {
        this.applicationStatus = applicationStatus;
    }

    public boolean isSaved() {
        return isSaved;
    }

    public void setSaved(boolean saved) {
        isSaved = saved;
    }
}
