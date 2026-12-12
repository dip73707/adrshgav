
package com.spdiginova.grampanchayat.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class CertificateForwardRequest {

    @NotBlank(message = "Applicant name is required")
    private String applicantName;

    @NotBlank(message = "Mobile number is required")
    private String mobileNumber;

    @Email(message = "Invalid email address")
    private String email;

    @NotNull(message = "Certificate type is required")
    private Long certificateTypeId;

    private LocalDate dateOfBirth;

    @NotBlank(message = "Details are required")
    @Size(max = 160, message = "Details cannot exceed 160 characters")
    private String details;

    private Boolean toiletAvailable;

    public String getApplicantName() {
        return applicantName;
    }

    public void setApplicantName(String applicantName) {
        this.applicantName = applicantName;
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public void setMobileNumber(String mobileNumber) {
        this.mobileNumber = mobileNumber;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Long getCertificateTypeId() {
        return certificateTypeId;
    }

    public void setCertificateTypeId(Long certificateTypeId) {
        this.certificateTypeId = certificateTypeId;
    }

    public LocalDate getDateOfBirth() {
        return dateOfBirth;
    }

    public void setDateOfBirth(LocalDate dateOfBirth) {
        this.dateOfBirth = dateOfBirth;
    }

    public String getDetails() {
        return details;
    }

    public void setDetails(String details) {
        this.details = details;
    }

    public Boolean getToiletAvailable() {
        return toiletAvailable;
    }

    public void setToiletAvailable(Boolean toiletAvailable) {
        this.toiletAvailable = toiletAvailable;
    }
}
