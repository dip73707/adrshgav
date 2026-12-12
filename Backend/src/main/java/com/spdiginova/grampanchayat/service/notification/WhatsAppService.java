
package com.spdiginova.grampanchayat.service.notification;

import com.spdiginova.grampanchayat.dto.request.CertificateForwardRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.Map;

@Service
public class WhatsAppService {

    private final RestClient restClient;

    @Value("${app.whatsapp.api-url}")
    private String apiUrl;

    @Value("${app.whatsapp.phone-number-id:}")
    private String phoneNumberId;

    @Value("${app.whatsapp.access-token:}")
    private String accessToken;

    @Value("${app.whatsapp.recipient:}")
    private String recipient;

    public WhatsAppService() {
        this.restClient = RestClient.create();
    }

    public String sendCertificateRequest(
            CertificateForwardRequest request,
            String certificateName) {

        if (phoneNumberId == null || phoneNumberId.isBlank()
                || accessToken == null || accessToken.isBlank()
                || recipient == null || recipient.isBlank()) {
            return "NOT_CONFIGURED";
        }

        String messageText =
                "New Certificate Request\n\n" +
                        "Applicant: " + request.getApplicantName() + "\n" +
                        "Mobile: " + request.getMobileNumber() + "\n" +
                        "Certificate: " + certificateName + "\n" +
                        "Details: " + request.getDetails();

        Map<String, Object> body = Map.of(
                "messaging_product", "whatsapp",
                "recipient_type", "individual",
                "to", recipient,
                "type", "text",
                "text", Map.of(
                        "preview_url", false,
                        "body", messageText
                )
        );

        try {
            restClient.post()
                    .uri(apiUrl + "/" + phoneNumberId + "/messages")
                    .header(
                            HttpHeaders.AUTHORIZATION,
                            "Bearer " + accessToken
                    )
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(body)
                    .retrieve()
                    .toBodilessEntity();

            return "ACCEPTED_BY_PROVIDER";

        } catch (Exception exception) {
            return "FAILED";
        }
    }
}
