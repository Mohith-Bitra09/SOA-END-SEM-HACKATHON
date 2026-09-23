package com.driveease.booking.dto;

import java.time.LocalDate;

public class BookingRequest {
    private Long vehicleId;
    private String username;
    private LocalDate startDate;
    private LocalDate endDate;

    public BookingRequest() {}

    public BookingRequest(Long vehicleId, String username, LocalDate startDate, LocalDate endDate) {
        this.vehicleId = vehicleId;
        this.username = username;
        this.startDate = startDate;
        this.endDate = endDate;
    }

    public Long getVehicleId() { return vehicleId; }
    public void setVehicleId(Long vehicleId) { this.vehicleId = vehicleId; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }

    public LocalDate getEndDate() { return endDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }
}
