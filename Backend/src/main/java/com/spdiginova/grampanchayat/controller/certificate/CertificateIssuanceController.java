
package com.spdiginova.grampanchayat.controller.certificate;

import com.spdiginova.grampanchayat.dto.response.CertificateResponse;
import com.spdiginova.grampanchayat.entity.user.User;
import com.spdiginova.grampanchayat.service.certificate.CertificateIssuanceService;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/gram-sevak/certificates")
@PreAuthorize("hasRole('GRAM_SEVAK')")
public class CertificateIssuanceController {

    private final CertificateIssuanceService certificateService;

    public CertificateIssuanceController(
            CertificateIssuanceService certificateService) {
        this.certificateService = certificateService;
    }

    @PostMapping("/issue/{applicationId}")
    @ResponseStatus(HttpStatus.CREATED)
    public CertificateResponse issueCertificate(
            @PathVariable Long applicationId,
            @AuthenticationPrincipal User currentUser) {

        return certificateService.issueCertificate(
                applicationId, currentUser);
    }

    @GetMapping
    public List<CertificateResponse> getAllCertificates() {
        return certificateService.getAllCertificates();
    }

    @GetMapping("/application/{applicationId}")
    public CertificateResponse getByApplicationId(
            @PathVariable Long applicationId) {

        return certificateService.getCertificateByApplicationId(
                applicationId);
    }

    @GetMapping("/number/{certificateNumber}")
    public CertificateResponse getByCertificateNumber(
            @PathVariable String certificateNumber) {

        return certificateService.getCertificateByNumber(
                certificateNumber);
    }

    @GetMapping("/{id}")
    public CertificateResponse getById(@PathVariable Long id) {
        return certificateService.getCertificateById(id);
    }
}

