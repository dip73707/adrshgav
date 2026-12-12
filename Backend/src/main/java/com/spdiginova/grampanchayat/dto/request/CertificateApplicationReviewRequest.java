
package com.spdiginova.grampanchayat.dto.request;

import jakarta.validation.constraints.Size;

public class CertificateApplicationReviewRequest {

    @Size(max = 500)
    private String remarks;

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }
}
