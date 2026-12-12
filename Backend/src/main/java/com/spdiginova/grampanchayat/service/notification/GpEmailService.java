
package com.spdiginova.grampanchayat.service.notification;

import com.spdiginova.grampanchayat.dto.request.GpEmailRequest;

import jakarta.mail.internet.MimeMessage;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class GpEmailService {

    private final JavaMailSender mailSender;

    @Value("${app.gram-panchayat.email-to}")
    private String recipientEmail;

    public GpEmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendGpEmail(GpEmailRequest request) throws Exception {

        if (recipientEmail == null || recipientEmail.isBlank()) {
            throw new IllegalStateException(
                    "Gram Panchayat email address is not configured"
            );
        }

        MimeMessage message = mailSender.createMimeMessage();

        MimeMessageHelper helper =
                new MimeMessageHelper(message, false, "UTF-8");

        helper.setTo(recipientEmail);
        helper.setSubject("New Citizen Request - Gram Panchayat");

        String body =
                "नवीन नागरिक अर्ज\n\n" +
                        "अर्जदाराचे नाव: " + request.getApplicantName() + "\n\n" +
                        "तपशील:\n" + request.getDetails() + "\n\n" +
                        "हा अर्ज eGramSuvidha पोर्टलद्वारे पाठविण्यात आला आहे.";

        helper.setText(body, false);

        mailSender.send(message);
    }
}
