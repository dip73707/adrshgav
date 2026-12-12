package com.spdiginova.grampanchayat.dto.response;

public class CertificateForwardResponse {

    private String message;
    private String emailStatus;
    private String whatsappStatus;

    public CertificateForwardResponse() {
    }

    public CertificateForwardResponse(
            String message,
            String emailStatus,
            String whatsappStatus) {
        this.message = message;
        this.emailStatus = emailStatus;
        this.whatsappStatus = whatsappStatus;
    }

    public String getMessage() {
        return message;
    }

    public String getEmailStatus() {
        return emailStatus;
    }

    public String getWhatsappStatus() {
        return whatsappStatus;
    }
}