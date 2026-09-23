package com.driveease.vehicle.config;

import com.driveease.vehicle.entity.Vehicle;
import com.driveease.vehicle.repository.VehicleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final VehicleRepository vehicleRepository;

    public DataInitializer(VehicleRepository vehicleRepository) {
        this.vehicleRepository = vehicleRepository;
    }

    @Override
    public void run(String... args) {
        if (vehicleRepository.count() == 0) {
            vehicleRepository.saveAll(List.of(
                Vehicle.builder()
                        .make("Tesla")
                        .model("Model 3")
                        .licensePlate("EV-101-CA")
                        .category("ELECTRIC")
                        .status("AVAILABLE")
                        .dailyRate(new BigDecimal("120.00"))
                        .build(),
                Vehicle.builder()
                        .make("Toyota")
                        .model("Camry")
                        .licensePlate("SED-202-NY")
                        .category("SEDAN")
                        .status("AVAILABLE")
                        .dailyRate(new BigDecimal("65.00"))
                        .build(),
                Vehicle.builder()
                        .make("Ford")
                        .model("F-150")
                        .licensePlate("TRK-303-TX")
                        .category("TRUCK")
                        .status("AVAILABLE")
                        .dailyRate(new BigDecimal("95.00"))
                        .build()
            ));
        }
    }
}
