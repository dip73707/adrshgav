
package com.spdiginova.grampanchayat.dto.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

import java.time.LocalDate;

public class VillageStatisticsRequest {

    @NotNull
    @PositiveOrZero
    private Integer totalPopulation;

    @NotNull
    @PositiveOrZero
    private Integer malePopulation;

    @NotNull
    @PositiveOrZero
    private Integer femalePopulation;

    @NotNull
    @PositiveOrZero
    private Integer totalVoters;

    @NotNull
    @PositiveOrZero
    private Integer totalWards;

    @NotNull
    @PositiveOrZero
    private Integer totalHouseholds;

    private LocalDate nextGramSabhaDate;

    public Integer getTotalPopulation() {
        return totalPopulation;
    }

    public void setTotalPopulation(Integer totalPopulation) {
        this.totalPopulation = totalPopulation;
    }

    public Integer getMalePopulation() {
        return malePopulation;
    }

    public void setMalePopulation(Integer malePopulation) {
        this.malePopulation = malePopulation;
    }

    public Integer getFemalePopulation() {
        return femalePopulation;
    }

    public void setFemalePopulation(Integer femalePopulation) {
        this.femalePopulation = femalePopulation;
    }

    public Integer getTotalVoters() {
        return totalVoters;
    }

    public void setTotalVoters(Integer totalVoters) {
        this.totalVoters = totalVoters;
    }

    public Integer getTotalWards() {
        return totalWards;
    }

    public void setTotalWards(Integer totalWards) {
        this.totalWards = totalWards;
    }

    public Integer getTotalHouseholds() {
        return totalHouseholds;
    }

    public void setTotalHouseholds(Integer totalHouseholds) {
        this.totalHouseholds = totalHouseholds;
    }

    public LocalDate getNextGramSabhaDate() {
        return nextGramSabhaDate;
    }

    public void setNextGramSabhaDate(LocalDate nextGramSabhaDate) {
        this.nextGramSabhaDate = nextGramSabhaDate;
    }
}
