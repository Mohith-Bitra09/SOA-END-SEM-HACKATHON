package com.driveease.booking.service;

import com.driveease.booking.client.VehicleClient;
import com.driveease.booking.dto.BookingRequest;
import com.driveease.booking.dto.VehicleDto;
import com.driveease.booking.entity.Booking;
import com.driveease.booking.repository.BookingRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final VehicleClient vehicleClient;

    public BookingService(BookingRepository bookingRepository, VehicleClient vehicleClient) {
        this.bookingRepository = bookingRepository;
        this.vehicleClient = vehicleClient;
    }

    public Booking createBooking(BookingRequest request) {
        VehicleDto vehicle = vehicleClient.getVehicleById(request.getVehicleId());
        if (vehicle == null) {
            throw new RuntimeException("Vehicle not found with ID: " + request.getVehicleId());
        }

        if (!"AVAILABLE".equalsIgnoreCase(vehicle.getStatus())) {
            throw new RuntimeException("Vehicle is currently not available for booking (Status: " + vehicle.getStatus() + ")");
        }

        long days = ChronoUnit.DAYS.between(request.getStartDate(), request.getEndDate());
        if (days <= 0) {
            days = 1;
        }

        BigDecimal totalCost = vehicle.getDailyRate().multiply(BigDecimal.valueOf(days));

        Booking booking = Booking.builder()
                .vehicleId(request.getVehicleId())
                .username(request.getUsername())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .totalCost(totalCost)
                .status("CONFIRMED")
                .build();

        Booking savedBooking = bookingRepository.save(booking);

        vehicleClient.updateVehicleStatus(request.getVehicleId(), "BOOKED");

        return savedBooking;
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + id));
    }

    public List<Booking> getBookingsByUsername(String username) {
        return bookingRepository.findByUsername(username);
    }

    public Booking cancelBooking(Long id) {
        Booking booking = getBookingById(id);
        if ("CANCELLED".equalsIgnoreCase(booking.getStatus())) {
            throw new RuntimeException("Booking is already cancelled");
        }

        booking.setStatus("CANCELLED");
        Booking updatedBooking = bookingRepository.save(booking);

        vehicleClient.updateVehicleStatus(booking.getVehicleId(), "AVAILABLE");

        return updatedBooking;
    }
}
