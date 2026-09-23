package com.driveease.booking.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long vehicleId;

    @Column(nullable = false)
    private String username;

    @Column(nullable = false)
    private LocalDate startDate;

    @Column(nullable = false)
    private LocalDate endDate;

    @Column(nullable = false)
    private BigDecimal totalCost;

    @Column(nullable = false)
    private String status;

    public Booking() {}

    public Booking(Long id, Long vehicleId, String username, LocalDate startDate, LocalDate endDate, BigDecimal totalCost, String status) {
        this.id = id;
        this.vehicleId = vehicleId;
        this.username = username;
        this.startDate = startDate;
        this.endDate = endDate;
        this.totalCost = totalCost;
        this.status = status;
    }

    public static BookingBuilder builder() {
        return new BookingBuilder();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getVehicleId() { return vehicleId; }
    public void setVehicleId(Long vehicleId) { this.vehicleId = vehicleId; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }

    public LocalDate getEndDate() { return endDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }

    public BigDecimal getTotalCost() { return totalCost; }
    public void setTotalCost(BigDecimal totalCost) { this.totalCost = totalCost; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public static class BookingBuilder {
        private Long id;
        private Long vehicleId;
        private String username;
        private LocalDate startDate;
        private LocalDate endDate;
        private BigDecimal totalCost;
        private String status;

        public BookingBuilder id(Long id) { this.id = id; return this; }
        public BookingBuilder vehicleId(Long vehicleId) { this.vehicleId = vehicleId; return this; }
        public BookingBuilder username(String username) { this.username = username; return this; }
        public BookingBuilder startDate(LocalDate startDate) { this.startDate = startDate; return this; }
        public BookingBuilder endDate(LocalDate endDate) { this.endDate = endDate; return this; }
        public BookingBuilder totalCost(BigDecimal totalCost) { this.totalCost = totalCost; return this; }
        public BookingBuilder status(String status) { this.status = status; return this; }

        public Booking build() {
            return new Booking(id, vehicleId, username, startDate, endDate, totalCost, status);
        }
    }
}
