
package com.spdiginova.grampanchayat.service.village;

import com.spdiginova.grampanchayat.dto.request.VillageRequest;
import com.spdiginova.grampanchayat.dto.response.VillageResponse;
import com.spdiginova.grampanchayat.entity.village.Village;
import com.spdiginova.grampanchayat.repository.village.VillageRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VillageService {

    private final VillageRepository villageRepository;

    // Constructor injection
    public VillageService(VillageRepository villageRepository) {
        this.villageRepository = villageRepository;
    }

    // Add new village
    public VillageResponse createVillage(VillageRequest request) {

        Village village = new Village();

        village.setVillageName(request.getVillageName());
        village.setTaluka(request.getTaluka());
        village.setDistrict(request.getDistrict());
        village.setState(request.getState());
        village.setPincode(request.getPincode());
        village.setDescription(request.getDescription());

        Village savedVillage = villageRepository.save(village);

        return convertToResponse(savedVillage);
    }

    // Get all villages
    public List<VillageResponse> getAllVillages() {

        return villageRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get village by ID
    public VillageResponse getVillageById(Long id) {

        Village village = villageRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Village not found with ID: " + id));

        return convertToResponse(village);
    }

    // Update village
    public VillageResponse updateVillage(Long id, VillageRequest request) {

        Village village = villageRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Village not found with ID: " + id));

        village.setVillageName(request.getVillageName());
        village.setTaluka(request.getTaluka());
        village.setDistrict(request.getDistrict());
        village.setState(request.getState());
        village.setPincode(request.getPincode());
        village.setDescription(request.getDescription());

        Village updatedVillage = villageRepository.save(village);

        return convertToResponse(updatedVillage);
    }

    // Delete village
    public void deleteVillage(Long id) {

        Village village = villageRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Village not found with ID: " + id));

        villageRepository.delete(village);
    }

    // Convert Entity into Response DTO
    private VillageResponse convertToResponse(Village village) {

        return new VillageResponse(
                village.getId(),
                village.getVillageName(),
                village.getTaluka(),
                village.getDistrict(),
                village.getState(),
                village.getPincode(),
                village.getDescription()
        );
    }
}
