package com.LogiSphere.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.LogiSphere.entity.OtherExpense;

@Repository
public interface OtherExpenseRepository extends JpaRepository<OtherExpense, Long> {
    List<OtherExpense> findByVehicleId(Long vehicleId);
}