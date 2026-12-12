
package com.spdiginova.grampanchayat.controller.village;

import com.spdiginova.grampanchayat.dto.request.VillageStatisticsRequest;
import com.spdiginova.grampanchayat.dto.response.VillageStatisticsResponse;
import com.spdiginova.grampanchayat.service.village.VillageStatisticsService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/village-statistics")
public class VillageStatisticsController {

    private final VillageStatisticsService statisticsService;

    public VillageStatisticsController(
            VillageStatisticsService statisticsService) {
        this.statisticsService = statisticsService;
    }

    // 1. Get statistics - Public
    @GetMapping("/{villageId}")
    public ResponseEntity<VillageStatisticsResponse> getStatistics(
            @PathVariable Long villageId) {

        return ResponseEntity.ok(
                statisticsService.getStatistics(villageId)
        );
    }

    // 2. Create statistics - ADMIN
    @PostMapping("/{villageId}")
    public ResponseEntity<VillageStatisticsResponse> createStatistics(
            @PathVariable Long villageId,
            @Valid @RequestBody VillageStatisticsRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED).body(
                statisticsService.createStatistics(villageId, request)
        );
    }

    // 3. Update statistics - ADMIN
    @PutMapping("/{villageId}")
    public ResponseEntity<VillageStatisticsResponse> updateStatistics(
            @PathVariable Long villageId,
            @Valid @RequestBody VillageStatisticsRequest request) {

        return ResponseEntity.ok(
                statisticsService.updateStatistics(villageId, request)
        );
    }
}
