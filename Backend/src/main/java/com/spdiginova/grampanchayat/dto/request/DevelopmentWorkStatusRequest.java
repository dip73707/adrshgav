
package com.spdiginova.grampanchayat.dto.request;

import com.spdiginova.grampanchayat.entity.developmentwork.DevelopmentWork.WorkStatus;
import jakarta.validation.constraints.NotNull;

public class DevelopmentWorkStatusRequest {

    @NotNull(message = "Work status is required")
    private WorkStatus workStatus;

    public WorkStatus getWorkStatus() {
        return workStatus;
    }

    public void setWorkStatus(WorkStatus workStatus) {
        this.workStatus = workStatus;
    }
}