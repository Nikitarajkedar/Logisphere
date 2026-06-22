package com.LogiSphere.service;

import com.LogiSphere.entity.Vehicle;
import java.util.List;

public interface VehicleService {
    Vehicle addVehicle(Vehicle vehicle);
    List<Vehicle> getAllVehicles();
    Vehicle getVehicleById(Long id);
    void deleteVehicle(Long id);
    Vehicle updateVehicle(Long id, Vehicle vehicle); // नवीन ॲड केले
}