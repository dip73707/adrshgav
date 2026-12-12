
package com.spdiginova.grampanchayat.dto.response;

import com.spdiginova.grampanchayat.entity.certificate.CertificateType;

import java.time.LocalDateTime;

public class CertificateTypeResponse {

    private Long id;
    private String nameMarathi;
    private String nameEnglish;
    private String description;
    private boolean active;
    private LocalDateTime createdAt;

    public CertificateTypeResponse(CertificateType certificateType) {
        this.id = certificateType.getId();
        this.nameMarathi = certificateType.getNameMarathi();
        this.nameEnglish = certificateType.getNameEnglish();
        this.description = certificateType.getDescription();
        this.active = certificateType.isActive();
        this.createdAt = certificateType.getCreatedAt();
    }

    public Long getId() {
        return id;
    }

    public String getNameMarathi() {
        return nameMarathi;
    }

    public String getNameEnglish() {
        return nameEnglish;
    }

    public String getDescription() {
        return description;
    }

    public boolean isActive() {
        return active;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
