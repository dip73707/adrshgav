
package com.spdiginova.grampanchayat.controller.village;

import com.spdiginova.grampanchayat.dto.request.VillageRequest;
import com.spdiginova.grampanchayat.dto.response.VillageResponse;
import com.spdiginova.grampanchayat.service.village.VillageService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/villages")
public class VillageController {

    private final VillageService villageService;

    // Constructor injection
    public VillageController(VillageService villageService) {
        this.villageService = villageService;
    }

    // 1. Create Village
    @PostMapping
    public ResponseEntity<VillageResponse> createVillage(
            @RequestBody VillageRequest request) {

        VillageResponse response =
                villageService.createVillage(request);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // 2. Get All Villages
    @GetMapping
    public ResponseEntity<List<VillageResponse>> getAllVillages() {

        return ResponseEntity.ok(
                villageService.getAllVillages()
        );
    }

    // 3. Get Village By ID
    @GetMapping("/{id}")
    public ResponseEntity<VillageResponse> getVillageById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                villageService.getVillageById(id)
        );
    }

    // 4. Update Village
    @PutMapping("/{id}")
    public ResponseEntity<VillageResponse> updateVillage(
            @PathVariable Long id,
            @RequestBody VillageRequest request) {

        return ResponseEntity.ok(
                villageService.updateVillage(id, request)
        );
    }

    // 5. Delete Village
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVillage(
            @PathVariable Long id) {

        villageService.deleteVillage(id);

        return ResponseEntity.noContent().build();
    }
}
