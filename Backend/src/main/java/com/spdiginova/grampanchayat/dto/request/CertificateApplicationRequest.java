
package com.spdiginova.grampanchayat.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class CertificateApplicationRequest {

    @NotBlank
    @Size(max = 150)
    private String applicantName;

    @NotBlank
    @Pattern(regexp = "^[0-9]{10,15}$")
    private String mobileNumber;

    @Email
    private String email;

    @NotNull
    private Long certificateTypeId;

    @Past
    private LocalDate dateOfBirth;

    @NotBlank
    @Size(max = 160)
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
