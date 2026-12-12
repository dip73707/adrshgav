
package com.spdiginova.grampanchayat.repository.certificate;

import com.spdiginova.grampanchayat.entity.certificate.Certificate;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CertificateRepository
        extends JpaRepository<Certificate, Long> {

    Optional<Certificate> findByCertificateNumber(
            String certificateNumber);

    Optional<Certificate> findByApplication_Id(
            Long applicationId);

    boolean existsByApplication_Id(Long applicationId);

    boolean existsByCertificateNumber(String certificateNumber);
}
