
package com.spdiginova.grampanchayat.controller.developmentwork;

import com.spdiginova.grampanchayat.dto.request.DevelopmentWorkActiveRequest;
import com.spdiginova.grampanchayat.dto.request.DevelopmentWorkRequest;
import com.spdiginova.grampanchayat.dto.request.DevelopmentWorkStatusRequest;
import com.spdiginova.grampanchayat.dto.response.DevelopmentWorkResponse;
import com.spdiginova.grampanchayat.service.developmentwork.DevelopmentWorkService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/development-works")
public class DevelopmentWorkController {

    private final DevelopmentWorkService service;

    public DevelopmentWorkController(DevelopmentWorkService service) {
        this.service = service;
    }

    // PUBLIC: view active works
    @GetMapping
    public List<DevelopmentWorkResponse> getPublicWorks() {
        return service.getPublicWorks();
    }

    // GRAM_SEVAK: view all records, including inactive ones
    @GetMapping("/management")
    @PreAuthorize("hasRole('GRAM_SEVAK')")
    public List<DevelopmentWorkResponse> getAllWorksForManagement() {
        return service.getAllWorksForManagement();
    }

    // PUBLIC: view one active work
    @GetMapping("/{id}")
    public DevelopmentWorkResponse getPublicWorkById(
            @PathVariable Long id) {
        return service.getPublicWorkById(id);
    }

    // PUBLIC: village-wise active works
    @GetMapping("/village/{villageId}")
    public List<DevelopmentWorkResponse> getPublicWorksByVillage(
            @PathVariable Long villageId) {
        return service.getPublicWorksByVillage(villageId);
    }

    // GRAM_SEVAK ONLY: create
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasRole('GRAM_SEVAK')")
    public DevelopmentWorkResponse createWork(
            @Valid @RequestBody DevelopmentWorkRequest request) {
        return service.createWork(request);
    }

    // GRAM_SEVAK ONLY: update details
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('GRAM_SEVAK')")
    public DevelopmentWorkResponse updateWork(
            @PathVariable Long id,
            @Valid @RequestBody DevelopmentWorkRequest request) {
        return service.updateWork(id, request);
    }

    // GRAM_SEVAK ONLY: update progress status
    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('GRAM_SEVAK')")
    public DevelopmentWorkResponse updateWorkStatus(
            @PathVariable Long id,
            @Valid @RequestBody DevelopmentWorkStatusRequest request) {
        return service.updateWorkStatus(id, request.getWorkStatus());
    }

    // GRAM_SEVAK ONLY: activate/deactivate
    @PatchMapping("/{id}/active-status")
    @PreAuthorize("hasRole('GRAM_SEVAK')")
    public DevelopmentWorkResponse updateActiveStatus(
            @PathVariable Long id,
            @Valid @RequestBody DevelopmentWorkActiveRequest request) {
        return service.updateActiveStatus(id, request.getActive());
    }
}