
package com.spdiginova.grampanchayat.entity.village;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "village_statistics")
public class VillageStatistics {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "village_id", nullable = false, unique = true)
    private Village village;

    @Column(nullable = false)
    private Integer totalPopulation;

    @Column(nullable = false)
    private Integer malePopulation;

    @Column(nullable = false)
    private Integer femalePopulation;

    @Column(nullable = false)
    private Integer totalVoters;

    @Column(nullable = false)
    private Integer totalWards;

    @Column(nullable = false)
    private Integer totalHouseholds;

    private LocalDate nextGramSabhaDate;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public VillageStatistics() {
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public Village getVillage() {
        return village;
    }

    public void setVillage(Village village) {
        this.village = village;
    }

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

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
