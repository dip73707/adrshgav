
package com.spdiginova.grampanchayat.controller.certificate;

import com.spdiginova.grampanchayat.dto.response.CertificateTypeResponse;
import com.spdiginova.grampanchayat.service.certificate.CertificateTypeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.spdiginova.grampanchayat.dto.request.CertificateTypeRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import com.spdiginova.grampanchayat.dto.request.CertificateTypeStatusRequest;
import java.util.List;

@RestController
@RequestMapping("/api/v1/certificate-types")
public class CertificateTypeController {

    private final CertificateTypeService certificateTypeService;

    public CertificateTypeController(
            CertificateTypeService certificateTypeService) {
        this.certificateTypeService = certificateTypeService;
    }

    // Get all active certificate types
    @GetMapping
    public ResponseEntity<List<CertificateTypeResponse>>
    getActiveCertificateTypes() {

        return ResponseEntity.ok(
                certificateTypeService.getActiveCertificateTypes()
        );
    }

    // Get certificate type by ID
    @GetMapping("/{id}")
    public ResponseEntity<CertificateTypeResponse>
    getCertificateTypeById(@PathVariable Long id) {

        return ResponseEntity.ok(
                certificateTypeService.getCertificateTypeById(id)
        );
    }


    // ADMIN: Create a new certificate type
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CertificateTypeResponse> createCertificateType(
            @Valid @RequestBody CertificateTypeRequest request) {

        CertificateTypeResponse response =
                certificateTypeService.createCertificateType(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // ADMIN: Update an existing certificate type
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CertificateTypeResponse> updateCertificateType(
            @PathVariable Long id,
            @Valid @RequestBody CertificateTypeRequest request) {

        return ResponseEntity.ok(
                certificateTypeService.updateCertificateType(id, request)
        );
    }


    // ADMIN: Activate or deactivate certificate type
    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CertificateTypeResponse> updateCertificateTypeStatus(
            @PathVariable Long id,
            @RequestBody CertificateTypeStatusRequest request) {

        return ResponseEntity.ok(
                certificateTypeService.updateCertificateTypeStatus(id, request)
        );
    }


}
