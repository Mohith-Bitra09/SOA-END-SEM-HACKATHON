package com.driveease.booking.client;

import com.driveease.booking.dto.VehicleDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "VEHICLE-SERVICE")
public interface VehicleClient {

    @GetMapping("/api/vehicles/{id}")
    VehicleDto getVehicleById(@PathVariable("id") Long id);

    @PutMapping("/api/vehicles/{id}/status")
    VehicleDto updateVehicleStatus(@PathVariable("id") Long id, @RequestParam("status") String status);
}
