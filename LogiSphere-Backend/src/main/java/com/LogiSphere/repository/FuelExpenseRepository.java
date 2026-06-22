package com.LogiSphere.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.LogiSphere.entity.FuelExpense;

@Repository
public interface FuelExpenseRepository extends JpaRepository<FuelExpense, Long> {
    List<FuelExpense> findByVehicleId(Long vehicleId);
}	