package com.volunteer.skillmatcher.dto;

import jakarta.validation.constraints.NotBlank;

public class ApplicationReviewRequest {

    // "ACCEPTED" or "REJECTED"
    @NotBlank(message = "Review status is required (ACCEPTED or REJECTED)")
    private String status;

    private String reviewNotes;

    public ApplicationReviewRequest() {}

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getReviewNotes() {
        return reviewNotes;
    }

    public void setReviewNotes(String reviewNotes) {
        this.reviewNotes = reviewNotes;
    }
}
