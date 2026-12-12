
package com.spdiginova.grampanchayat.controller;

import com.spdiginova.grampanchayat.dto.request.GpEmailRequest;
import com.spdiginova.grampanchayat.service.notification.GpEmailService;

import jakarta.validation.Valid;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/gp-email")
public class GpEmailController {

    private static final Logger log =
            LoggerFactory.getLogger(GpEmailController.class);

    private final GpEmailService gpEmailService;

    public GpEmailController(GpEmailService gpEmailService) {
        this.gpEmailService = gpEmailService;
    }

    @PostMapping("/send")
    public ResponseEntity<Map<String, String>> sendEmail(
            @Valid @RequestBody GpEmailRequest request) {

        try {
            gpEmailService.sendGpEmail(request);

            return ResponseEntity.ok(Map.of(
                    "status", "SUCCESS",
                    "message", "आपला अर्ज ग्रामपंचायतीला ईमेलद्वारे पाठविण्यात आला आहे."
            ));

        } catch (Exception exception) {

            log.error("GP email sending failed", exception);

            return ResponseEntity.internalServerError().body(Map.of(
                    "status", "FAILED",
                    "message", "ईमेल पाठवता आला नाही. कृपया पुन्हा प्रयत्न करा."
            ));
        }
    }
}
