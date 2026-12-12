
package com.spdiginova.grampanchayat.dto.request;

import com.spdiginova.grampanchayat.entity.certificate.CertificateApplicationStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class CertificateApplicationDecisionRequest {

    @NotNull
    private CertificateApplicationStatus decision;

    @Size(max = 500)
    private String remarks;

    public CertificateApplicationStatus getDecision() {
        return decision;
    }

    public void setDecision(CertificateApplicationStatus decision) {
        this.decision = decision;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }
}
