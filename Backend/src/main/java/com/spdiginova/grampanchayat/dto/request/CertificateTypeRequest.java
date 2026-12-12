
package com.spdiginova.grampanchayat.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CertificateTypeRequest {

    @NotBlank(message = "Marathi certificate name is required")
    @Size(max = 150)
    private String nameMarathi;

    @NotBlank(message = "English certificate name is required")
    @Size(max = 150)
    private String nameEnglish;

    @Size(max = 500)
    private String description;

    public String getNameMarathi() {
        return nameMarathi;
    }

    public void setNameMarathi(String nameMarathi) {
        this.nameMarathi = nameMarathi;
    }

    public String getNameEnglish() {
        return nameEnglish;
    }

    public void setNameEnglish(String nameEnglish) {
        this.nameEnglish = nameEnglish;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
