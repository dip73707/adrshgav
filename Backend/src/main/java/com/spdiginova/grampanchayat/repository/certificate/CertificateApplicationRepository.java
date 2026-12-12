
package com.spdiginova.grampanchayat.repository.certificate;

import com.spdiginova.grampanchayat.entity.certificate.CertificateApplication;
import com.spdiginova.grampanchayat.entity.certificate.CertificateApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CertificateApplicationRepository
        extends JpaRepository<CertificateApplication, Long> {

    Optional<CertificateApplication> findByApplicationNumber(
            String applicationNumber);

    boolean existsByApplicationNumber(String applicationNumber);

    List<CertificateApplication> findByStatus(
            CertificateApplicationStatus status);

    List<CertificateApplication> findByMobileNumber(
            String mobileNumber);
}
