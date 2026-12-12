package com.spdiginova.grampanchayat.service.certificate;

import com.spdiginova.grampanchayat.dto.request.CertificateForwardRequest;
import com.spdiginova.grampanchayat.dto.response.CertificateForwardResponse;
import com.spdiginova.grampanchayat.entity.certificate.CertificateType;
import com.spdiginova.grampanchayat.repository.certificate.CertificateTypeRepository;
import com.spdiginova.grampanchayat.service.notification.EmailService;
import com.spdiginova.grampanchayat.service.notification.WhatsAppService;
import org.springframework.stereotype.Service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
@Service
public class CertificateForwardService {

    private final CertificateTypeRepository certificateTypeRepository;
    private final EmailService emailService;
    private final WhatsAppService whatsAppService;
    private static final Logger log =
            LoggerFactory.getLogger(CertificateForwardService.class);

    public CertificateForwardService(
            CertificateTypeRepository certificateTypeRepository,
            EmailService emailService,
            WhatsAppService whatsAppService) {

        this.certificateTypeRepository = certificateTypeRepository;
        this.emailService = emailService;
        this.whatsAppService = whatsAppService;
    }

    public CertificateForwardResponse forwardRequest(
            CertificateForwardRequest request) {

        CertificateType certificateType =
                certificateTypeRepository
                        .findById(request.getCertificateTypeId())
                        .orElseThrow(() ->
                                new RuntimeException("Certificate type not found"));

        if (!certificateType.isActive()) {
            throw new RuntimeException("Certificate type is inactive");
        }

        String certificateName =
                certificateType.getNameMarathi()
                        + " / "
                        + certificateType.getNameEnglish();

        String emailStatus;

        try {
            emailService.sendCertificateRequest(request, certificateName);
            emailStatus = "SENT_TO_EMAIL_PROVIDER";
        } catch (Exception exception) {
            log.error("Certificate request email sending failed", exception);
            emailStatus = "FAILED";
        }

        String whatsappStatus =
                whatsAppService.sendCertificateRequest(
                        request,
                        certificateName
                );

        String message;

        if (emailStatus.equals("SENT_TO_EMAIL_PROVIDER")
                && whatsappStatus.equals("ACCEPTED_BY_PROVIDER")) {
            message = "Request sent to both configured channels.";
        } else if (emailStatus.equals("SENT_TO_EMAIL_PROVIDER")) {
            message = "Email sent to provider. WhatsApp is not confirmed.";
        } else if (whatsappStatus.equals("ACCEPTED_BY_PROVIDER")) {
            message = "WhatsApp accepted by provider. Email failed.";
        } else {
            message = "Both forwarding channels failed or are not configured.";
        }

        return new CertificateForwardResponse(
                message,
                emailStatus,
                whatsappStatus
        );
    }
}