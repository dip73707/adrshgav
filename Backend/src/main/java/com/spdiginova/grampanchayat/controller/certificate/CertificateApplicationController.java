
package com.spdiginova.grampanchayat.controller.certificate;

import com.spdiginova.grampanchayat.dto.request.CertificateApplicationDecisionRequest;
import com.spdiginova.grampanchayat.dto.request.CertificateApplicationRequest;
import com.spdiginova.grampanchayat.dto.request.CertificateApplicationReviewRequest;
import com.spdiginova.grampanchayat.dto.response.CertificateApplicationResponse;
import com.spdiginova.grampanchayat.entity.certificate.CertificateApplicationStatus;
import com.spdiginova.grampanchayat.entity.user.User;
import com.spdiginova.grampanchayat.service.certificate.CertificateApplicationService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/gram-sevak/certificate-applications")
@PreAuthorize("hasRole('GRAM_SEVAK')")
public class CertificateApplicationController {

    private final CertificateApplicationService applicationService;

    public CertificateApplicationController(
            CertificateApplicationService applicationService) {

        this.applicationService = applicationService;
    }

    // Submit certificate application
    @PostMapping
    public ResponseEntity<CertificateApplicationResponse> submitApplication(
            @Valid @RequestBody CertificateApplicationRequest request,
            @AuthenticationPrincipal User currentUser) {

        CertificateApplicationResponse response =
                applicationService.submitApplication(
                        request, currentUser);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    // Get all applications
    @GetMapping
    public ResponseEntity<List<CertificateApplicationResponse>>
    getAllApplications() {

        return ResponseEntity.ok(
                applicationService.getAllApplications());
    }

    // Get application by ID
    @GetMapping("/{id}")
    public ResponseEntity<CertificateApplicationResponse>
    getApplicationById(@PathVariable Long id) {

        return ResponseEntity.ok(
                applicationService.getApplicationById(id));
    }

    // Track application by application number
    @GetMapping("/number/{applicationNumber}")
    public ResponseEntity<CertificateApplicationResponse>
    getApplicationByNumber(
            @PathVariable String applicationNumber) {

        return ResponseEntity.ok(
                applicationService.getApplicationByNumber(
                        applicationNumber));
    }

    // Filter applications by status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<CertificateApplicationResponse>>
    getApplicationsByStatus(
            @PathVariable CertificateApplicationStatus status) {

        return ResponseEntity.ok(
                applicationService.getApplicationsByStatus(status));
    }

    // Gram Sevak starts application review
    @PatchMapping("/{id}/review")
    public ResponseEntity<CertificateApplicationResponse>
    reviewApplication(
            @PathVariable Long id,
            @Valid @RequestBody
            CertificateApplicationReviewRequest request) {

        return ResponseEntity.ok(
                applicationService.reviewApplication(id, request));
    }

    // Gram Sevak approves or rejects application
    @PatchMapping("/{id}/decision")
    public ResponseEntity<CertificateApplicationResponse>
    decideApplication(
            @PathVariable Long id,
            @Valid @RequestBody
            CertificateApplicationDecisionRequest request) {

        return ResponseEntity.ok(
                applicationService.decideApplication(id, request));
    }
}
