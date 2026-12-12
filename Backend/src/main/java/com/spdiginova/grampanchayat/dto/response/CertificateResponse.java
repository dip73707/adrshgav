
package com.spdiginova.grampanchayat.dto.response;

import com.spdiginova.grampanchayat.entity.certificate.Certificate;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class CertificateResponse {

    private Long id;
    private String certificateNumber;
    private Long applicationId;
    private String applicationNumber;
    private String applicantName;
    private String mobileNumber;
    private String certificateNameMarathi;
    private String certificateNameEnglish;
    private LocalDate issueDate;
    private String issuedByName;
    private LocalDateTime createdAt;

    public CertificateResponse(Certificate certificate) {
        this.id = certificate.getId();
        this.certificateNumber =
                certificate.getCertificateNumber();

        this.applicationId =
                certificate.getApplication().getId();

        this.applicationNumber =
                certificate.getApplication().getApplicationNumber();

        this.applicantName =
                certificate.getApplication().getApplicantName();

        this.mobileNumber =
                certificate.getApplication().getMobileNumber();

        this.certificateNameMarathi =
                certificate.getApplication()
                        .getCertificateType().getNameMarathi();

        this.certificateNameEnglish =
                certificate.getApplication()
                        .getCertificateType().getNameEnglish();

        this.issueDate = certificate.getIssueDate();

        this.issuedByName =
                certificate.getIssuedBy().getFullName();

        this.createdAt = certificate.getCreatedAt();
    }

    public Long getId() {
        return id;
    }

    public String getCertificateNumber() {
        return certificateNumber;
    }

    public Long getApplicationId() {
        return applicationId;
    }

    public String getApplicationNumber() {
        return applicationNumber;
    }

    public String getApplicantName() {
        return applicantName;
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public String getCertificateNameMarathi() {
        return certificateNameMarathi;
    }

    public String getCertificateNameEnglish() {
        return certificateNameEnglish;
    }

    public LocalDate getIssueDate() {
        return issueDate;
    }

    public String getIssuedByName() {
        return issuedByName;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
