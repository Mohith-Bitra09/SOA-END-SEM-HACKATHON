package com.driveease.booking.dto;

import java.math.BigDecimal;

public class VehicleDto {
    private Long id;
    private String make;
    private String model;
    private String licensePlate;
    private String category;
    private String status;
    private BigDecimal dailyRate;

    public VehicleDto() {}

    public VehicleDto(Long id, String make, String model, String licensePlate, String category, String status, BigDecimal dailyRate) {
        this.id = id;
        this.make = make;
        this.model = model;
        this.licensePlate = licensePlate;
        this.category = category;
        this.status = status;
        this.dailyRate = dailyRate;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getMake() { return make; }
    public void setMake(String make) { this.make = make; }

    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }

    public String getLicensePlate() { return licensePlate; }
    public void setLicensePlate(String licensePlate) { this.licensePlate = licensePlate; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public BigDecimal getDailyRate() { return dailyRate; }
    public void setDailyRate(BigDecimal dailyRate) { this.dailyRate = dailyRate; }
}
