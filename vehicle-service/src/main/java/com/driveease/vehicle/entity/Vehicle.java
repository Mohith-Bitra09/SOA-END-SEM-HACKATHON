package com.driveease.vehicle.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "vehicles")
public class Vehicle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String make;

    @Column(nullable = false)
    private String model;

    @Column(unique = true, nullable = false)
    private String licensePlate;

    @Column(nullable = false)
    private String category;

    @Column(nullable = false)
    private String status;

    @Column(nullable = false)
    private BigDecimal dailyRate;

    public Vehicle() {}

    public Vehicle(Long id, String make, String model, String licensePlate, String category, String status, BigDecimal dailyRate) {
        this.id = id;
        this.make = make;
        this.model = model;
        this.licensePlate = licensePlate;
        this.category = category;
        this.status = status;
        this.dailyRate = dailyRate;
    }

    public static VehicleBuilder builder() {
        return new VehicleBuilder();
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

    public static class VehicleBuilder {
        private Long id;
        private String make;
        private String model;
        private String licensePlate;
        private String category;
        private String status;
        private BigDecimal dailyRate;

        public VehicleBuilder id(Long id) { this.id = id; return this; }
        public VehicleBuilder make(String make) { this.make = make; return this; }
        public VehicleBuilder model(String model) { this.model = model; return this; }
        public VehicleBuilder licensePlate(String licensePlate) { this.licensePlate = licensePlate; return this; }
        public VehicleBuilder category(String category) { this.category = category; return this; }
        public VehicleBuilder status(String status) { this.status = status; return this; }
        public VehicleBuilder dailyRate(BigDecimal dailyRate) { this.dailyRate = dailyRate; return this; }

        public Vehicle build() {
            return new Vehicle(id, make, model, licensePlate, category, status, dailyRate);
        }
    }
}
