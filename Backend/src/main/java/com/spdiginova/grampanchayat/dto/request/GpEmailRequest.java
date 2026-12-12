
package com.spdiginova.grampanchayat.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class GpEmailRequest {

    @NotBlank(message = "Applicant name is required")
    @Size(max = 100, message = "Applicant name cannot exceed 100 characters")
    private String applicantName;

    @NotBlank(message = "Details are required")
    private String details;

    public String getApplicantName() {
        return applicantName;
    }

    public void setApplicantName(String applicantName) {
        this.applicantName = applicantName;
    }

    public String getDetails() {
        return details;
    }

    public void setDetails(String details) {
        this.details = details;
    }
}
