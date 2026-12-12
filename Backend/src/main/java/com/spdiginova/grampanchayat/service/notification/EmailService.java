
package com.spdiginova.grampanchayat.service.notification;

import com.spdiginova.grampanchayat.dto.request.CertificateForwardRequest;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${app.certificate-forward.email-to}")
    private String recipientEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendCertificateRequest(
            CertificateForwardRequest request,
            String certificateName) throws Exception {

        MimeMessage message = mailSender.createMimeMessage();

        // Attachment disabled
        MimeMessageHelper helper =
                new MimeMessageHelper(message, false, "UTF-8");

        helper.setTo(recipientEmail);

        helper.setSubject(
                "New Certificate Request - " + certificateName
        );

        String body =
                "New Certificate Request\n\n" +
                        "Applicant Name: " + request.getApplicantName() + "\n" +
                        "Mobile Number: " + request.getMobileNumber() + "\n" +
                        "Email: " + request.getEmail() + "\n" +
                        "Certificate Type: " + certificateName + "\n" +
                        "Date of Birth: " + request.getDateOfBirth() + "\n" +
                        "Details: " + request.getDetails() + "\n" +
                        "Toilet Available: " + request.getToiletAvailable();

        helper.setText(body, false);

        mailSender.send(message);
    }
}
