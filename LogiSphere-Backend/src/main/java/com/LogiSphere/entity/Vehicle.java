package com.LogiSphere.entity;

import java.time.LocalDate;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

@Entity
public class Vehicle {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String vehicleName;
    private String vehicleNumber;
    private String companyName;
    private String passingType;
    private String registrationNo;
    
    // Expiry Date
    private LocalDate insuranceStartDate;
    private LocalDate insuranceExpiryDate;
    private LocalDate smokeTestExpiry;
    private String permitNumber;
    private LocalDate permitExpiryDate;
    private LocalDate gearBoxExpiryDate;
    private LocalDate oilChangeDate;
    private LocalDate purchaseDate;
    
    private String remark;
    private String documentPath;

    //  (Capacity & Dimensions)
    private Double gvw;
    private Double payloadCapacity;
    private Integer seatingCapacity;
    private Double cargoLength;
    private Double cargoWidth;
    private Double cargoHeight;



    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getVehicleName() { return vehicleName; }
    public void setVehicleName(String vehicleName) { this.vehicleName = vehicleName; }

    public String getVehicleNumber() { return vehicleNumber; }
    public void setVehicleNumber(String vehicleNumber) { this.vehicleNumber = vehicleNumber; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getPassingType() { return passingType; }
    public void setPassingType(String passingType) { this.passingType = passingType; }

    public String getRegistrationNo() { return registrationNo; }
    public void setRegistrationNo(String registrationNo) { this.registrationNo = registrationNo; }

    public LocalDate getInsuranceStartDate() { return insuranceStartDate; }
    public void setInsuranceStartDate(LocalDate insuranceStartDate) { this.insuranceStartDate = insuranceStartDate; }

    public LocalDate getInsuranceExpiryDate() { return insuranceExpiryDate; }
    public void setInsuranceExpiryDate(LocalDate insuranceExpiryDate) { this.insuranceExpiryDate = insuranceExpiryDate; }

    public LocalDate getSmokeTestExpiry() { return smokeTestExpiry; }
    public void setSmokeTestExpiry(LocalDate smokeTestExpiry) { this.smokeTestExpiry = smokeTestExpiry; }

    public String getPermitNumber() { return permitNumber; }
    public void setPermitNumber(String permitNumber) { this.permitNumber = permitNumber; }

    public LocalDate getPermitExpiryDate() { return permitExpiryDate; }
    public void setPermitExpiryDate(LocalDate permitExpiryDate) { this.permitExpiryDate = permitExpiryDate; }

    public LocalDate getGearBoxExpiryDate() { return gearBoxExpiryDate; }
    public void setGearBoxExpiryDate(LocalDate gearBoxExpiryDate) { this.gearBoxExpiryDate = gearBoxExpiryDate; }

    public LocalDate getOilChangeDate() { return oilChangeDate; }
    public void setOilChangeDate(LocalDate oilChangeDate) { this.oilChangeDate = oilChangeDate; }

    public LocalDate getPurchaseDate() { return purchaseDate; }
    public void setPurchaseDate(LocalDate purchaseDate) { this.purchaseDate = purchaseDate; }

    public String getRemark() { return remark; }
    public void setRemark(String remark) { this.remark = remark; }

    public String getDocumentPath() { return documentPath; }
    public void setDocumentPath(String documentPath) { this.documentPath = documentPath; }

    // नवीन फील्ड्ससाठी Getters आणि Setters
    public Double getGvw() { return gvw; }
    public void setGvw(Double gvw) { this.gvw = gvw; }

    public Double getPayloadCapacity() { return payloadCapacity; }
    public void setPayloadCapacity(Double payloadCapacity) { this.payloadCapacity = payloadCapacity; }

    public Integer getSeatingCapacity() { return seatingCapacity; }
    public void setSeatingCapacity(Integer seatingCapacity) { this.seatingCapacity = seatingCapacity; }

    public Double getCargoLength() { return cargoLength; }
    public void setCargoLength(Double cargoLength) { this.cargoLength = cargoLength; }

    public Double getCargoWidth() { return cargoWidth; }
    public void setCargoWidth(Double cargoWidth) { this.cargoWidth = cargoWidth; }

    public Double getCargoHeight() { return cargoHeight; }
    public void setCargoHeight(Double cargoHeight) { this.cargoHeight = cargoHeight; }
}