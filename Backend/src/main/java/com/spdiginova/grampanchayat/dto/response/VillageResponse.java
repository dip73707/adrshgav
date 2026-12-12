
package com.spdiginova.grampanchayat.dto.response;

public class VillageResponse {

    private Long id;
    private String villageName;
    private String taluka;
    private String district;
    private String state;
    private String pincode;
    private String description;

    public VillageResponse() {
    }

    public VillageResponse(
            Long id,
            String villageName,
            String taluka,
            String district,
            String state,
            String pincode,
            String description) {

        this.id = id;
        this.villageName = villageName;
        this.taluka = taluka;
        this.district = district;
        this.state = state;
        this.pincode = pincode;
        this.description = description;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getVillageName() {
        return villageName;
    }

    public void setVillageName(String villageName) {
        this.villageName = villageName;
    }

    public String getTaluka() {
        return taluka;
    }

    public void setTaluka(String taluka) {
        this.taluka = taluka;
    }

    public String getDistrict() {
        return district;
    }

    public void setDistrict(String district) {
        this.district = district;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getPincode() {
        return pincode;
    }

    public void setPincode(String pincode) {
        this.pincode = pincode;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
