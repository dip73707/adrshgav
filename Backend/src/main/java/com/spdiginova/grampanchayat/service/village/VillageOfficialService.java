
package com.spdiginova.grampanchayat.service.village;

import com.spdiginova.grampanchayat.dto.request.VillageOfficialRequest;
import com.spdiginova.grampanchayat.dto.response.VillageOfficialResponse;
import com.spdiginova.grampanchayat.entity.village.Village;
import com.spdiginova.grampanchayat.entity.village.VillageOfficial;
import com.spdiginova.grampanchayat.repository.village.VillageOfficialRepository;
import com.spdiginova.grampanchayat.repository.village.VillageRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class VillageOfficialService {

    private final VillageOfficialRepository officialRepository;
    private final VillageRepository villageRepository;

    public VillageOfficialService(
            VillageOfficialRepository officialRepository,
            VillageRepository villageRepository) {
        this.officialRepository = officialRepository;
        this.villageRepository = villageRepository;
    }

    @Transactional(readOnly = true)
    public List<VillageOfficialResponse> getAllOfficials() {
        return officialRepository.findAllByOrderByIdDesc()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public VillageOfficialResponse getOfficialById(Long id) {
        VillageOfficial official = officialRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Village official not found"));

        return convertToResponse(official);
    }

    @Transactional
    public VillageOfficialResponse createOfficial(VillageOfficialRequest request) {

        Village village = villageRepository.findById(request.getVillageId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Village not found"));

        validateDates(request);

        VillageOfficial official = new VillageOfficial();
        official.setVillage(village);
        applyRequest(official, request);
        official.setActive(true);

        return convertToResponse(officialRepository.save(official));
    }

    @Transactional
    public VillageOfficialResponse updateOfficial(
            Long id, VillageOfficialRequest request) {

        VillageOfficial official = officialRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Village official not found"));

        Village village = villageRepository.findById(request.getVillageId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Village not found"));

        validateDates(request);

        official.setVillage(village);
        applyRequest(official, request);

        return convertToResponse(officialRepository.save(official));
    }

    @Transactional
    public VillageOfficialResponse updateStatus(
            Long id, Boolean active) {

        VillageOfficial official = officialRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Village official not found"));

        official.setActive(active);

        return convertToResponse(officialRepository.save(official));
    }

    private void validateDates(VillageOfficialRequest request) {
        if (request.getTermStartDate() != null
                && request.getTermEndDate() != null
                && request.getTermEndDate().isBefore(request.getTermStartDate())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Term end date cannot be before term start date");
        }
    }

    private void applyRequest(
            VillageOfficial official,
            VillageOfficialRequest request) {

        official.setFullName(request.getFullName());
        official.setDesignation(request.getDesignation());
        official.setMobileNumber(request.getMobileNumber());
        official.setEmail(request.getEmail());
        official.setTermStartDate(request.getTermStartDate());
        official.setTermEndDate(request.getTermEndDate());
    }

    private VillageOfficialResponse convertToResponse(
            VillageOfficial official) {

        return new VillageOfficialResponse(
                official.getId(),
                official.getVillage().getId(),
                official.getVillage().getVillageName(),
                official.getFullName(),
                official.getDesignation(),
                official.getMobileNumber(),
                official.getEmail(),
                official.getTermStartDate(),
                official.getTermEndDate(),
                official.getActive(),
                official.getCreatedAt(),
                official.getUpdatedAt()
        );
    }
}
