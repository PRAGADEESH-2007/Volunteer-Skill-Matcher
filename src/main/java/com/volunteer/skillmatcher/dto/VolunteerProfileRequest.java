package com.volunteer.skillmatcher.dto;

import java.util.Set;

public class VolunteerProfileRequest {

    private String fullName;
    private String phoneNumber;
    private String headline;
    private String bio;
    private String location;
    private String city;
    private String state;
    private String availability;
    private Integer hoursContributed;
    private String profileImageUrl;
    private Set<Long> skillIds;
    private Set<Long> interestCategoryIds;

    public VolunteerProfileRequest() {}

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getHeadline() {
        return headline;
    }

    public void setHeadline(String headline) {
        this.headline = headline;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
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

    public String getAvailability() {
        return availability;
    }

    public void setAvailability(String availability) {
        this.availability = availability;
    }

    public Integer getHoursContributed() {
        return hoursContributed;
    }

    public void setHoursContributed(Integer hoursContributed) {
        this.hoursContributed = hoursContributed;
    }

    public String getProfileImageUrl() {
        return profileImageUrl;
    }

    public void setProfileImageUrl(String profileImageUrl) {
        this.profileImageUrl = profileImageUrl;
    }

    public Set<Long> getSkillIds() {
        return skillIds;
    }

    public void setSkillIds(Set<Long> skillIds) {
        this.skillIds = skillIds;
    }

    public Set<Long> getInterestCategoryIds() {
        return interestCategoryIds;
    }

    public void setInterestCategoryIds(Set<Long> interestCategoryIds) {
        this.interestCategoryIds = interestCategoryIds;
    }
}
