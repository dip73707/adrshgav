
package com.spdiginova.grampanchayat.dto.response;

import com.spdiginova.grampanchayat.entity.certificate.CertificateApplication;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class CertificateApplicationResponse {

    private Long id;
    private String applicationNumber;
    private String applicantName;
    private String mobileNumber;
    private String email;
    private Long certificateTypeId;
    private String certificateNameMarathi;
    private String certificateNameEnglish;
    private LocalDate dateOfBirth;
    private String details;
    private Boolean toiletAvailable;
    private String status;
    private String reviewRemarks;
    private LocalDateTime reviewedAt;
    private LocalDateTime createdAt;

    public CertificateApplicationResponse(
            CertificateApplication application) {

        this.id = application.getId();
        this.applicationNumber = application.getApplicationNumber();
        this.applicantName = application.getApplicantName();
        this.mobileNumber = application.getMobileNumber();
        this.email = application.getEmail();

        this.certificateTypeId =
                application.getCertificateType().getId();

        this.certificateNameMarathi =
                application.getCertificateType().getNameMarathi();

        this.certificateNameEnglish =
                application.getCertificateType().getNameEnglish();

        this.dateOfBirth = application.getDateOfBirth();
        this.details = application.getDetails();
        this.toiletAvailable = application.getToiletAvailable();

        this.status = application.getStatus().name();
        this.reviewRemarks = application.getReviewRemarks();
        this.reviewedAt = application.getReviewedAt();
        this.createdAt = application.getCreatedAt();
    }

    public Long getId() { return id; }
    public String getApplicationNumber() { return applicationNumber; }
    public String getApplicantName() { return applicantName; }
    public String getMobileNumber() { return mobileNumber; }
    public String getEmail() { return email; }
    public Long getCertificateTypeId() { return certificateTypeId; }
    public String getCertificateNameMarathi() { return certificateNameMarathi; }
    public String getCertificateNameEnglish() { return certificateNameEnglish; }
    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public String getDetails() { return details; }
    public Boolean getToiletAvailable() { return toiletAvailable; }
    public String getStatus() { return status; }
    public String getReviewRemarks() { return reviewRemarks; }
    public LocalDateTime getReviewedAt() { return reviewedAt; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
