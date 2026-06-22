package com.LogiSphere.serviceImpl;

import com.LogiSphere.entity.Vehicle;
import com.LogiSphere.repository.VehicleRepository;
import com.LogiSphere.service.VehicleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VehicleServiceImpl implements VehicleService {

    @Autowired
    private VehicleRepository vehicleRepository;

    @Override
    public Vehicle addVehicle(Vehicle vehicle) {
        return vehicleRepository.save(vehicle);
    }

    @Override
    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }

    @Override
    public Vehicle getVehicleById(Long id) {
        return vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found with id: " + id));
    }

    @Override
    public void deleteVehicle(Long id) {
        vehicleRepository.deleteById(id);
    }

    @Override
    public Vehicle updateVehicle(Long id, Vehicle vehicle) {
        Vehicle existingVehicle = getVehicleById(id);
        existingVehicle.setVehicleName(vehicle.getVehicleName());
        existingVehicle.setVehicleNumber(vehicle.getVehicleNumber());
        existingVehicle.setCompanyName(vehicle.getCompanyName());
        existingVehicle.setPassingType(vehicle.getPassingType());
        existingVehicle.setRegistrationNo(vehicle.getRegistrationNo());
        existingVehicle.setInsuranceStartDate(vehicle.getInsuranceStartDate());
        existingVehicle.setInsuranceExpiryDate(vehicle.getInsuranceExpiryDate());
        existingVehicle.setSmokeTestExpiry(vehicle.getSmokeTestExpiry());
        existingVehicle.setPermitNumber(vehicle.getPermitNumber());
        existingVehicle.setPermitExpiryDate(vehicle.getPermitExpiryDate());
        existingVehicle.setGearBoxExpiryDate(vehicle.getGearBoxExpiryDate());
        existingVehicle.setOilChangeDate(vehicle.getOilChangeDate());
        existingVehicle.setPurchaseDate(vehicle.getPurchaseDate());
        existingVehicle.setRemark(vehicle.getRemark());
        existingVehicle.setDocumentPath(vehicle.getDocumentPath());        
        return vehicleRepository.save(existingVehicle);
    }
}