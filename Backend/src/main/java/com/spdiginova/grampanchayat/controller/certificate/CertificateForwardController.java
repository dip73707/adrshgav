
package com.spdiginova.grampanchayat.controller.certificate;

import com.spdiginova.grampanchayat.dto.request.CertificateForwardRequest;
import com.spdiginova.grampanchayat.dto.response.CertificateForwardResponse;
import com.spdiginova.grampanchayat.service.certificate.CertificateForwardService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/certificate-requests")
public class CertificateForwardController {

    private final CertificateForwardService certificateForwardService;

    public CertificateForwardController(
            CertificateForwardService certificateForwardService) {
        this.certificateForwardService = certificateForwardService;
    }

    @PostMapping("/forward")
    public ResponseEntity<CertificateForwardResponse> forwardRequest(
            @Valid @RequestBody CertificateForwardRequest request) {

        CertificateForwardResponse response =
                certificateForwardService.forwardRequest(request);

        return ResponseEntity.ok(response);
    }
}
