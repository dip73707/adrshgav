
package com.spdiginova.grampanchayat.dto.request;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public class DevelopmentWorkRequest {

    @NotNull(message = "Village ID is required")
    @Positive(message = "Village ID must be positive")
    private Long villageId;

    @NotBlank(message = "Work name is required")
    @Size(max = 200)
    private String workName;

    @NotBlank(message = "Work category is required")
    @Size(max = 100)
    private String workCategory;

    @Size(max = 1000)
    private String description;

    @NotNull(message = "Estimated budget is required")
    @DecimalMin(value = "0.01", message = "Budget must be greater than zero")
    @Digits(integer = 12, fraction = 2)
    private BigDecimal estimatedBudget;

    @Size(max = 200)
    private String contractorName;

    @Size(max = 100)
    private String workOrderNumber;

    private LocalDate startDate;

    private LocalDate expectedEndDate;

    @NotNull(message = "Completion percentage is required")
    @DecimalMin("0.00")
    @DecimalMax("100.00")
    @Digits(integer = 3, fraction = 2)
    private BigDecimal completionPercentage;

    public Long getVillageId() { return villageId; }
    public void setVillageId(Long villageId) { this.villageId = villageId; }

    public String getWorkName() { return workName; }
    public void setWorkName(String workName) { this.workName = workName; }

    public String getWorkCategory() { return workCategory; }
    public void setWorkCategory(String workCategory) { this.workCategory = workCategory; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public BigDecimal getEstimatedBudget() { return estimatedBudget; }
    public void setEstimatedBudget(BigDecimal estimatedBudget) { this.estimatedBudget = estimatedBudget; }

    public String getContractorName() { return contractorName; }
    public void setContractorName(String contractorName) { this.contractorName = contractorName; }

    public String getWorkOrderNumber() { return workOrderNumber; }
    public void setWorkOrderNumber(String workOrderNumber) { this.workOrderNumber = workOrderNumber; }

    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }

    public LocalDate getExpectedEndDate() { return expectedEndDate; }
    public void setExpectedEndDate(LocalDate expectedEndDate) { this.expectedEndDate = expectedEndDate; }

    public BigDecimal getCompletionPercentage() { return completionPercentage; }
    public void setCompletionPercentage(BigDecimal completionPercentage) { this.completionPercentage = completionPercentage; }
}