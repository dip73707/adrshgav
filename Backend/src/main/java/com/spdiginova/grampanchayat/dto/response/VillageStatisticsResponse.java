
package com.spdiginova.grampanchayat.dto.response;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class VillageStatisticsResponse {

    private Long id;
    private Long villageId;
    private String villageName;
    private Integer totalPopulation;
    private Integer malePopulation;
    private Integer femalePopulation;
    private Integer totalVoters;
    private Integer totalWards;
    private Integer totalHouseholds;
    private LocalDate nextGramSabhaDate;
    private LocalDateTime updatedAt;

    public VillageStatisticsResponse(
            Long id,
            Long villageId,
            String villageName,
            Integer totalPopulation,
            Integer malePopulation,
            Integer femalePopulation,
            Integer totalVoters,
            Integer totalWards,
            Integer totalHouseholds,
            LocalDate nextGramSabhaDate,
            LocalDateTime updatedAt) {

        this.id = id;
        this.villageId = villageId;
        this.villageName = villageName;
        this.totalPopulation = totalPopulation;
        this.malePopulation = malePopulation;
        this.femalePopulation = femalePopulation;
        this.totalVoters = totalVoters;
        this.totalWards = totalWards;
        this.totalHouseholds = totalHouseholds;
        this.nextGramSabhaDate = nextGramSabhaDate;
        this.updatedAt = updatedAt;
    }

    public Long getId() { return id; }
    public Long getVillageId() { return villageId; }
    public String getVillageName() { return villageName; }
    public Integer getTotalPopulation() { return totalPopulation; }
    public Integer getMalePopulation() { return malePopulation; }
    public Integer getFemalePopulation() { return femalePopulation; }
    public Integer getTotalVoters() { return totalVoters; }
    public Integer getTotalWards() { return totalWards; }
    public Integer getTotalHouseholds() { return totalHouseholds; }
    public LocalDate getNextGramSabhaDate() { return nextGramSabhaDate; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
