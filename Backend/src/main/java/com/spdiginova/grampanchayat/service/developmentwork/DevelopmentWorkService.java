
package com.spdiginova.grampanchayat.service.developmentwork;

import com.spdiginova.grampanchayat.dto.request.DevelopmentWorkRequest;
import com.spdiginova.grampanchayat.dto.response.DevelopmentWorkResponse;
import com.spdiginova.grampanchayat.entity.developmentwork.DevelopmentWork;
import com.spdiginova.grampanchayat.entity.village.Village;
import com.spdiginova.grampanchayat.repository.developmentwork.DevelopmentWorkRepository;
import com.spdiginova.grampanchayat.repository.village.VillageRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;



import java.math.BigDecimal;
import java.util.List;

@Service
@Transactional
public class DevelopmentWorkService {

    private final DevelopmentWorkRepository workRepository;
    private final VillageRepository villageRepository;

    public DevelopmentWorkService(
            DevelopmentWorkRepository workRepository,
            VillageRepository villageRepository) {
        this.workRepository = workRepository;
        this.villageRepository = villageRepository;
    }

    // Public website: only active works
    @Transactional(readOnly = true)
    public List<DevelopmentWorkResponse> getPublicWorks() {
        return workRepository.findByActiveTrueOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Gram Sevak management: active and inactive works
    public List<DevelopmentWorkResponse> getAllWorksForManagement() {
        return workRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Public website: active works for one village
    @Transactional(readOnly = true)
    public List<DevelopmentWorkResponse> getPublicWorksByVillage(
            Long villageId) {

        if (!villageRepository.existsById(villageId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Village not found");
        }

        return workRepository
                .findByVillage_IdAndActiveTrueOrderByCreatedAtDesc(villageId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Public website: do not reveal inactive records
    @Transactional(readOnly = true)
    public DevelopmentWorkResponse getPublicWorkById(Long id) {
        DevelopmentWork work = workRepository.findByIdAndActiveTrue(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Development work not found"));

        return toResponse(work);
    }

    public DevelopmentWorkResponse createWork(
            DevelopmentWorkRequest request) {

        validateDates(request);

        Village village = villageRepository.findById(request.getVillageId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Village not found"));

        checkWorkOrderNumber(request.getWorkOrderNumber());

        DevelopmentWork work = new DevelopmentWork();
        work.setVillage(village);
        applyRequest(work, request);

        return toResponse(workRepository.save(work));
    }

    public DevelopmentWorkResponse updateWork(
            Long id, DevelopmentWorkRequest request) {

        validateDates(request);

        DevelopmentWork work = findWork(id);

        Village village = villageRepository.findById(request.getVillageId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Village not found"));

        String orderNumber = normalizeOrderNumber(
                request.getWorkOrderNumber());

        if (orderNumber != null
                && workRepository.existsByWorkOrderNumberAndIdNot(
                orderNumber, id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Work order number already exists");
        }

        work.setVillage(village);
        applyRequest(work, request);

        return toResponse(workRepository.save(work));
    }

    public DevelopmentWorkResponse updateWorkStatus(
            Long id, DevelopmentWork.WorkStatus status) {

        DevelopmentWork work = findWork(id);
        work.setWorkStatus(status);

        if (status == DevelopmentWork.WorkStatus.COMPLETED) {
            work.setCompletionPercentage(new BigDecimal("100.00"));
        }

        return toResponse(workRepository.save(work));
    }

    public DevelopmentWorkResponse updateActiveStatus(
            Long id, Boolean active) {

        DevelopmentWork work = findWork(id);
        work.setActive(active);

        return toResponse(workRepository.save(work));
    }

    private DevelopmentWork findWork(Long id) {
        return workRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Development work not found"));
    }

    private void validateDates(DevelopmentWorkRequest request) {
        if (request.getStartDate() != null
                && request.getExpectedEndDate() != null
                && request.getExpectedEndDate()
                .isBefore(request.getStartDate())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Expected end date cannot be before start date");
        }
    }

    private String normalizeOrderNumber(String orderNumber) {
        if (orderNumber == null || orderNumber.isBlank()) {
            return null;
        }
        return orderNumber.trim();
    }

    private void checkWorkOrderNumber(String orderNumber) {
        String normalized = normalizeOrderNumber(orderNumber);

        if (normalized != null
                && workRepository.existsByWorkOrderNumber(normalized)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Work order number already exists");
        }
    }

    private void applyRequest(
            DevelopmentWork work,
            DevelopmentWorkRequest request) {

        work.setWorkName(request.getWorkName().trim());
        work.setWorkCategory(request.getWorkCategory().trim());
        work.setDescription(request.getDescription());
        work.setEstimatedBudget(request.getEstimatedBudget());
        work.setContractorName(request.getContractorName());
        work.setWorkOrderNumber(
                normalizeOrderNumber(request.getWorkOrderNumber()));
        work.setStartDate(request.getStartDate());
        work.setExpectedEndDate(request.getExpectedEndDate());
        work.setCompletionPercentage(request.getCompletionPercentage());
    }

    private DevelopmentWorkResponse toResponse(DevelopmentWork work) {
        return new DevelopmentWorkResponse(
                work.getId(),
                work.getVillage().getId(),
                work.getVillage().getVillageName(),
                work.getWorkName(),
                work.getWorkCategory(),
                work.getDescription(),
                work.getEstimatedBudget(),
                work.getContractorName(),
                work.getWorkOrderNumber(),
                work.getStartDate(),
                work.getExpectedEndDate(),
                work.getCompletionPercentage(),
                work.getWorkStatus(),
                work.getActive(),
                work.getCreatedAt(),
                work.getUpdatedAt()
        );
    }
}