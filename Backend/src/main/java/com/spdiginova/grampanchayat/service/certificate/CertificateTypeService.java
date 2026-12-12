
package com.spdiginova.grampanchayat.service.certificate;

import com.spdiginova.grampanchayat.dto.response.CertificateTypeResponse;
import com.spdiginova.grampanchayat.entity.certificate.CertificateType;
import com.spdiginova.grampanchayat.repository.certificate.CertificateTypeRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.spdiginova.grampanchayat.dto.request.CertificateTypeRequest;
import org.springframework.http.HttpStatus;
import com.spdiginova.grampanchayat.dto.request.CertificateTypeStatusRequest;

import java.util.List;

@Service
public class CertificateTypeService {

    private final CertificateTypeRepository certificateTypeRepository;

    public CertificateTypeService(
            CertificateTypeRepository certificateTypeRepository) {
        this.certificateTypeRepository = certificateTypeRepository;
    }

    public List<CertificateTypeResponse> getActiveCertificateTypes() {

        return certificateTypeRepository.findByActiveTrue()
                .stream()
                .map(CertificateTypeResponse::new)
                .toList();
    }

    public CertificateTypeResponse getCertificateTypeById(Long id) {

        CertificateType certificateType = certificateTypeRepository
                .findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Certificate type not found"
                ));

        return new CertificateTypeResponse(certificateType);
    }


    public CertificateTypeResponse createCertificateType(
            CertificateTypeRequest request) {

        if (certificateTypeRepository.existsByNameMarathi(
                request.getNameMarathi())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Certificate type already exists"
            );
        }

        CertificateType certificateType = new CertificateType();

        certificateType.setNameMarathi(request.getNameMarathi());
        certificateType.setNameEnglish(request.getNameEnglish());
        certificateType.setDescription(request.getDescription());
        certificateType.setActive(true);

        CertificateType saved =
                certificateTypeRepository.save(certificateType);

        return new CertificateTypeResponse(saved);
    }

    public CertificateTypeResponse updateCertificateType(
            Long id,
            CertificateTypeRequest request) {

        CertificateType certificateType = certificateTypeRepository
                .findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Certificate type not found"
                ));

        if (!certificateType.getNameMarathi().equals(
                request.getNameMarathi())
                && certificateTypeRepository.existsByNameMarathi(
                request.getNameMarathi())) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Certificate type already exists"
            );
        }

        certificateType.setNameMarathi(request.getNameMarathi());
        certificateType.setNameEnglish(request.getNameEnglish());
        certificateType.setDescription(request.getDescription());

        CertificateType updated =
                certificateTypeRepository.save(certificateType);

        return new CertificateTypeResponse(updated);
    }


    public CertificateTypeResponse updateCertificateTypeStatus(
            Long id,
            CertificateTypeStatusRequest request) {

        CertificateType certificateType = certificateTypeRepository
                .findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Certificate type not found"
                ));

        certificateType.setActive(request.isActive());

        CertificateType updated =
                certificateTypeRepository.save(certificateType);

        return new CertificateTypeResponse(updated);
    }


}
