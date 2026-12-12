
package com.spdiginova.grampanchayat.service.certificate;

import com.spdiginova.grampanchayat.dto.request.CertificateApplicationDecisionRequest;
import com.spdiginova.grampanchayat.dto.request.CertificateApplicationRequest;
import com.spdiginova.grampanchayat.dto.request.CertificateApplicationReviewRequest;
import com.spdiginova.grampanchayat.dto.response.CertificateApplicationResponse;
import com.spdiginova.grampanchayat.entity.certificate.CertificateApplication;
import com.spdiginova.grampanchayat.entity.certificate.CertificateApplicationStatus;
import com.spdiginova.grampanchayat.entity.certificate.CertificateType;
import com.spdiginova.grampanchayat.entity.user.User;
import com.spdiginova.grampanchayat.repository.certificate.CertificateApplicationRepository;
import com.spdiginova.grampanchayat.repository.certificate.CertificateTypeRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class CertificateApplicationService {

    private final CertificateApplicationRepository applicationRepository;
    private final CertificateTypeRepository certificateTypeRepository;

    public CertificateApplicationService(
            CertificateApplicationRepository applicationRepository,
            CertificateTypeRepository certificateTypeRepository) {

        this.applicationRepository = applicationRepository;
        this.certificateTypeRepository = certificateTypeRepository;
    }

    // Submit application
    @Transactional
    public CertificateApplicationResponse submitApplication(
            CertificateApplicationRequest request,
            User submittedBy) {

        CertificateType certificateType =
                certificateTypeRepository.findById(
                                request.getCertificateTypeId())
                        .orElseThrow(() -> new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Certificate type not found"));

        if (!certificateType.isActive()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "This certificate type is currently inactive");
        }

        CertificateApplication application =
                new CertificateApplication();

        application.setApplicationNumber(generateApplicationNumber());
        application.setApplicantName(request.getApplicantName());
        application.setMobileNumber(request.getMobileNumber());
        application.setEmail(request.getEmail());
        application.setCertificateType(certificateType);
        application.setDateOfBirth(request.getDateOfBirth());
        application.setDetails(request.getDetails());
        application.setToiletAvailable(request.getToiletAvailable());
        application.setSubmittedBy(submittedBy);
        application.setStatus(CertificateApplicationStatus.SUBMITTED);

        CertificateApplication saved =
                applicationRepository.save(application);

        return new CertificateApplicationResponse(saved);
    }

    // Generate unique application number
    private String generateApplicationNumber() {

        String number;

        do {
            number = "GP-CERT-" +
                    UUID.randomUUID()
                            .toString()
                            .substring(0, 8)
                            .toUpperCase();
        } while (applicationRepository.existsByApplicationNumber(number));

        return number;
    }

    // Get all applications
    @Transactional(readOnly = true)
    public List<CertificateApplicationResponse> getAllApplications() {

        return applicationRepository.findAll()
                .stream()
                .map(CertificateApplicationResponse::new)
                .toList();
    }

    // Get application by ID
    @Transactional(readOnly = true)
    public CertificateApplicationResponse getApplicationById(Long id) {

        CertificateApplication application = getApplication(id);

        return new CertificateApplicationResponse(application);
    }

    // Get application by application number
    @Transactional(readOnly = true)
    public CertificateApplicationResponse getApplicationByNumber(
            String applicationNumber) {

        CertificateApplication application =
                applicationRepository.findByApplicationNumber(applicationNumber)
                        .orElseThrow(() -> new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Application not found"));

        return new CertificateApplicationResponse(application);
    }

    // Get applications by status
    @Transactional(readOnly = true)
    public List<CertificateApplicationResponse> getApplicationsByStatus(
            CertificateApplicationStatus status) {

        return applicationRepository.findByStatus(status)
                .stream()
                .map(CertificateApplicationResponse::new)
                .toList();
    }

    // Gram Sevak starts reviewing application
    @Transactional
    public CertificateApplicationResponse reviewApplication(
            Long id,
            CertificateApplicationReviewRequest request) {

        CertificateApplication application = getApplication(id);

        if (application.getStatus()
                != CertificateApplicationStatus.SUBMITTED) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only submitted applications can be reviewed");
        }

        application.setStatus(
                CertificateApplicationStatus.UNDER_REVIEW);

        application.setReviewRemarks(request.getRemarks());
        application.setReviewedAt(LocalDateTime.now());

        return new CertificateApplicationResponse(
                applicationRepository.save(application));
    }

    // Gram Sevak approves or rejects application
    @Transactional
    public CertificateApplicationResponse decideApplication(
            Long id,
            CertificateApplicationDecisionRequest request) {

        CertificateApplication application = getApplication(id);

        if (application.getStatus()
                != CertificateApplicationStatus.UNDER_REVIEW) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Application must be under review before decision");
        }

        CertificateApplicationStatus decision =
                request.getDecision();

        if (decision != CertificateApplicationStatus.APPROVED
                && decision != CertificateApplicationStatus.REJECTED) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Decision must be APPROVED or REJECTED");
        }

        if (decision == CertificateApplicationStatus.REJECTED
                && (request.getRemarks() == null
                || request.getRemarks().isBlank())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Rejection remarks are required");
        }

        application.setStatus(decision);
        application.setReviewRemarks(request.getRemarks());
        application.setReviewedAt(LocalDateTime.now());

        return new CertificateApplicationResponse(
                applicationRepository.save(application));
    }

    private CertificateApplication getApplication(Long id) {

        return applicationRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Certificate application not found"));
    }
}
