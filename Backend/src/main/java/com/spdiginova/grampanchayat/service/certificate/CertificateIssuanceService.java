
package com.spdiginova.grampanchayat.service.certificate;

import com.spdiginova.grampanchayat.dto.response.CertificateResponse;
import com.spdiginova.grampanchayat.entity.certificate.Certificate;
import com.spdiginova.grampanchayat.entity.certificate.CertificateApplication;
import com.spdiginova.grampanchayat.entity.certificate.CertificateApplicationStatus;
import com.spdiginova.grampanchayat.entity.user.User;
import com.spdiginova.grampanchayat.repository.certificate.CertificateApplicationRepository;
import com.spdiginova.grampanchayat.repository.certificate.CertificateRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;

@Service
public class CertificateIssuanceService {

    private final CertificateRepository certificateRepository;
    private final CertificateApplicationRepository applicationRepository;

    public CertificateIssuanceService(
            CertificateRepository certificateRepository,
            CertificateApplicationRepository applicationRepository) {

        this.certificateRepository = certificateRepository;
        this.applicationRepository = applicationRepository;
    }

    @Transactional
    public CertificateResponse issueCertificate(
            Long applicationId, User currentUser) {

        CertificateApplication application =
                applicationRepository.findById(applicationId)
                        .orElseThrow(() ->
                                new ResponseStatusException(
                                        HttpStatus.NOT_FOUND,
                                        "Certificate application not found"));

        if (application.getStatus()
                != CertificateApplicationStatus.APPROVED) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only approved applications can receive certificates");
        }

        if (certificateRepository.existsByApplication_Id(applicationId)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Certificate already issued for this application");
        }

        Certificate certificate = new Certificate();

        String certificateNumber;

        do {
            certificateNumber = "GP-" +
                    LocalDate.now().getYear() + "-" +
                    java.util.UUID.randomUUID()
                            .toString()
                            .substring(0, 8)
                            .toUpperCase();
        } while (certificateRepository
                .existsByCertificateNumber(certificateNumber));

        certificate.setCertificateNumber(certificateNumber);
        certificate.setApplication(application);
        certificate.setIssueDate(LocalDate.now());
        certificate.setIssuedBy(currentUser);

        Certificate savedCertificate =
                certificateRepository.save(certificate);

        application.setStatus(CertificateApplicationStatus.ISSUED);

        return new CertificateResponse(savedCertificate);
    }

    @Transactional(readOnly = true)
    public List<CertificateResponse> getAllCertificates() {

        return certificateRepository.findAll()
                .stream()
                .map(CertificateResponse::new)
                .toList();
    }

    @Transactional(readOnly = true)
    public CertificateResponse getCertificateById(Long id) {

        Certificate certificate = certificateRepository.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Certificate not found"));

        return new CertificateResponse(certificate);
    }

    @Transactional(readOnly = true)
    public CertificateResponse getCertificateByApplicationId(
            Long applicationId) {

        Certificate certificate =
                certificateRepository.findByApplication_Id(applicationId)
                        .orElseThrow(() ->
                                new ResponseStatusException(
                                        HttpStatus.NOT_FOUND,
                                        "Certificate not found for this application"));

        return new CertificateResponse(certificate);
    }

    @Transactional(readOnly = true)
    public CertificateResponse getCertificateByNumber(
            String certificateNumber) {

        Certificate certificate =
                certificateRepository.findByCertificateNumber(
                                certificateNumber)
                        .orElseThrow(() ->
                                new ResponseStatusException(
                                        HttpStatus.NOT_FOUND,
                                        "Certificate not found"));

        return new CertificateResponse(certificate);
    }
}
