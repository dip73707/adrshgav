
package com.spdiginova.grampanchayat.dto.response;

import com.spdiginova.grampanchayat.entity.developmentwork.DevelopmentWork.WorkStatus;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class DevelopmentWorkResponse {

    private Long id;
    private Long villageId;
    private String villageName;
    private String workName;
    private String workCategory;
    private String description;
    private BigDecimal estimatedBudget;
    private String contractorName;
    private String workOrderNumber;
    private LocalDate startDate;
    private LocalDate expectedEndDate;
    private BigDecimal completionPercentage;
    private WorkStatus workStatus;
    private Boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public DevelopmentWorkResponse(
            Long id,
            Long villageId,
            String villageName,
            String workName,
            String workCategory,
            String description,
            BigDecimal estimatedBudget,
            String contractorName,
            String workOrderNumber,
            LocalDate startDate,
            LocalDate expectedEndDate,
            BigDecimal completionPercentage,
            WorkStatus workStatus,
            Boolean active,
            LocalDateTime createdAt,
            LocalDateTime updatedAt) {

        this.id = id;
        this.villageId = villageId;
        this.villageName = villageName;
        this.workName = workName;
        this.workCategory = workCategory;
        this.description = description;
        this.estimatedBudget = estimatedBudget;
        this.contractorName = contractorName;
        this.workOrderNumber = workOrderNumber;
        this.startDate = startDate;
        this.expectedEndDate = expectedEndDate;
        this.completionPercentage = completionPercentage;
        this.workStatus = workStatus;
        this.active = active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() { return id; }
    public Long getVillageId() { return villageId; }
    public String getVillageName() { return villageName; }
    public String getWorkName() { return workName; }
    public String getWorkCategory() { return workCategory; }
    public String getDescription() { return description; }
    public BigDecimal getEstimatedBudget() { return estimatedBudget; }
    public String getContractorName() { return contractorName; }
    public String getWorkOrderNumber() { return workOrderNumber; }
    public LocalDate getStartDate() { return startDate; }
    public LocalDate getExpectedEndDate() { return expectedEndDate; }
    public BigDecimal getCompletionPercentage() { return completionPercentage; }
    public WorkStatus getWorkStatus() { return workStatus; }
    public Boolean getActive() { return active; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}