
package com.spdiginova.grampanchayat.dto.response;

import com.spdiginova.grampanchayat.entity.user.User;

public class UserResponse {

    private Long id;
    private String fullName;
    private String mobileNumber;
    private String email;
    private String role;
    private boolean active;

    public UserResponse(User user) {
        this.id = user.getId();
        this.fullName = user.getFullName();
        this.mobileNumber = user.getMobileNumber();
        this.email = user.getEmail();
        this.role = user.getRole().name();
        this.active = user.isActive();
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public String getEmail() {
        return email;
    }

    public String getRole() {
        return role;
    }

    public boolean isActive() {
        return active;
    }
}
