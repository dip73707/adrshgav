
package com.spdiginova.grampanchayat.repository.certificate;

import com.spdiginova.grampanchayat.entity.certificate.CertificateType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CertificateTypeRepository
        extends JpaRepository<CertificateType, Long> {

    List<CertificateType> findByActiveTrue();

    Optional<CertificateType> findByNameMarathi(String nameMarathi);

    boolean existsByNameMarathi(String nameMarathi);
}
