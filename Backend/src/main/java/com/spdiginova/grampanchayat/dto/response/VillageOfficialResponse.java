
package com.spdiginova.grampanchayat.dto.response;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class VillageOfficialResponse {

    private Long id;
    private Long villageId;
    private String villageName;
    private String fullName;
    private String designation;
    private String mobileNumber;
    private String email;
    private LocalDate termStartDate;
    private LocalDate termEndDate;
    private Boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public VillageOfficialResponse(
            Long id,
            Long villageId,
            String villageName,
            String fullName,
            String designation,
            String mobileNumber,
            String email,
            LocalDate termStartDate,
            LocalDate termEndDate,
            Boolean active,
            LocalDateTime createdAt,
            LocalDateTime updatedAt) {

        this.id = id;
        this.villageId = villageId;
        this.villageName = villageName;
        this.fullName = fullName;
        this.designation = designation;
        this.mobileNumber = mobileNumber;
        this.email = email;
        this.termStartDate = termStartDate;
        this.termEndDate = termEndDate;
        this.active = active;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() { return id; }
    public Long getVillageId() { return villageId; }
    public String getVillageName() { return villageName; }
    public String getFullName() { return fullName; }
    public String getDesignation() { return designation; }
    public String getMobileNumber() { return mobileNumber; }
    public String getEmail() { return email; }
    public LocalDate getTermStartDate() { return termStartDate; }
    public LocalDate getTermEndDate() { return termEndDate; }
    public Boolean getActive() { return active; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
