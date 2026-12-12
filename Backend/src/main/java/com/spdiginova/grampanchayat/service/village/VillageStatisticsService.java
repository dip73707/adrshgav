
package com.spdiginova.grampanchayat.service.village;

import com.spdiginova.grampanchayat.dto.request.VillageStatisticsRequest;
import com.spdiginova.grampanchayat.dto.response.VillageStatisticsResponse;
import com.spdiginova.grampanchayat.entity.village.Village;
import com.spdiginova.grampanchayat.entity.village.VillageStatistics;
import com.spdiginova.grampanchayat.repository.village.VillageRepository;
import com.spdiginova.grampanchayat.repository.village.VillageStatisticsRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class VillageStatisticsService {

    private final VillageStatisticsRepository statisticsRepository;
    private final VillageRepository villageRepository;

    public VillageStatisticsService(
            VillageStatisticsRepository statisticsRepository,
            VillageRepository villageRepository) {
        this.statisticsRepository = statisticsRepository;
        this.villageRepository = villageRepository;
    }

    @Transactional(readOnly = true)
    public VillageStatisticsResponse getStatistics(Long villageId) {

        VillageStatistics statistics = statisticsRepository
                .findByVillage_Id(villageId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Village statistics not found"
                ));

        return convertToResponse(statistics);
    }

    @Transactional
    public VillageStatisticsResponse createStatistics(
            Long villageId,
            VillageStatisticsRequest request) {

        Village village = villageRepository.findById(villageId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Village not found"
                ));

        if (statisticsRepository.existsByVillage_Id(villageId)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Statistics already exist for this village. Use PUT to update."
            );
        }

        validateStatistics(request);

        VillageStatistics statistics = new VillageStatistics();
        statistics.setVillage(village);

        applyRequest(statistics, request);

        return convertToResponse(statisticsRepository.save(statistics));
    }

    @Transactional
    public VillageStatisticsResponse updateStatistics(
            Long villageId,
            VillageStatisticsRequest request) {

        VillageStatistics statistics = statisticsRepository
                .findByVillage_Id(villageId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Village statistics not found. Create it first."
                ));

        validateStatistics(request);
        applyRequest(statistics, request);

        return convertToResponse(statisticsRepository.save(statistics));
    }

    private void validateStatistics(VillageStatisticsRequest request) {

//         {
//            throw new ResponseStatusException(
//                    HttpStatus.BAD_REQUEST,
//                    "Invalid population values"
//            );
//        }

        if (request.getMalePopulation() + request.getFemalePopulation()
                != request.getTotalPopulation()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Male population + female population must equal total population"
            );
        }

        if (request.getTotalVoters() > request.getTotalPopulation()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Total voters cannot exceed total population"
            );
        }
    }

    private void applyRequest(
            VillageStatistics statistics,
            VillageStatisticsRequest request) {

        statistics.setTotalPopulation(request.getTotalPopulation());
        statistics.setMalePopulation(request.getMalePopulation());
        statistics.setFemalePopulation(request.getFemalePopulation());
        statistics.setTotalVoters(request.getTotalVoters());
        statistics.setTotalWards(request.getTotalWards());
        statistics.setTotalHouseholds(request.getTotalHouseholds());
        statistics.setNextGramSabhaDate(request.getNextGramSabhaDate());
    }

    private VillageStatisticsResponse convertToResponse(
            VillageStatistics statistics) {

        return new VillageStatisticsResponse(
                statistics.getId(),
                statistics.getVillage().getId(),
                statistics.getVillage().getVillageName(),
                statistics.getTotalPopulation(),
                statistics.getMalePopulation(),
                statistics.getFemalePopulation(),
                statistics.getTotalVoters(),
                statistics.getTotalWards(),
                statistics.getTotalHouseholds(),
                statistics.getNextGramSabhaDate(),
                statistics.getUpdatedAt()
        );
    }
}
