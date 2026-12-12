
package com.spdiginova.grampanchayat.controller.village;

import com.spdiginova.grampanchayat.dto.request.VillageOfficialRequest;
import com.spdiginova.grampanchayat.dto.request.VillageOfficialStatusRequest;
import com.spdiginova.grampanchayat.dto.response.VillageOfficialResponse;
import com.spdiginova.grampanchayat.service.village.VillageOfficialService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/village-officials")
public class VillageOfficialController {

    private final VillageOfficialService officialService;

    public VillageOfficialController(VillageOfficialService officialService) {
        this.officialService = officialService;
    }

    @GetMapping
    public ResponseEntity<List<VillageOfficialResponse>> getAllOfficials() {
        return ResponseEntity.ok(officialService.getAllOfficials());
    }

    @GetMapping("/{id}")
    public ResponseEntity<VillageOfficialResponse> getOfficialById(
            @PathVariable Long id) {
        return ResponseEntity.ok(officialService.getOfficialById(id));
    }

    @PostMapping
    public ResponseEntity<VillageOfficialResponse> createOfficial(
            @Valid @RequestBody VillageOfficialRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(officialService.createOfficial(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<VillageOfficialResponse> updateOfficial(
            @PathVariable Long id,
            @Valid @RequestBody VillageOfficialRequest request) {
        return ResponseEntity.ok(officialService.updateOfficial(id, request));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<VillageOfficialResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody VillageOfficialStatusRequest request) {
        return ResponseEntity.ok(
                officialService.updateStatus(id, request.getActive()));
    }
}
