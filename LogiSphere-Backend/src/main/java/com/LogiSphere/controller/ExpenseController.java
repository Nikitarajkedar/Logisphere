package com.LogiSphere.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.LogiSphere.entity.FuelExpense;
import com.LogiSphere.entity.OtherExpense;
import com.LogiSphere.service.ExpenseService;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin(origins = "http://localhost:5173")
public class ExpenseController {

    @Autowired private ExpenseService expenseService;

    // --- Fuel API Endpoints ---
    @PostMapping("/fuel")
    public ResponseEntity<FuelExpense> addFuel(@RequestBody FuelExpense exp) {
        return ResponseEntity.ok(expenseService.saveFuel(exp));
    }

    @GetMapping("/fuel/{vehicleId}")
    public List<FuelExpense> getFuel(@PathVariable Long vehicleId) {
        return expenseService.getFuelByVehicle(vehicleId);
    }

    @DeleteMapping("/fuel/{id}")
    public ResponseEntity<Void> deleteFuel(@PathVariable Long id) {
        expenseService.deleteFuel(id);
        return ResponseEntity.noContent().build();
    }

    // --- Other Expense API Endpoints ---
    @PostMapping("/other")
    public ResponseEntity<OtherExpense> addOther(@RequestBody OtherExpense exp) {
        return ResponseEntity.ok(expenseService.saveOther(exp));
    }

    @GetMapping("/other/{vehicleId}")
    public List<OtherExpense> getOther(@PathVariable Long vehicleId) {
        return expenseService.getOtherByVehicle(vehicleId);
    }

    @DeleteMapping("/other/{id}")
    public ResponseEntity<Void> deleteOther(@PathVariable Long id) {
        expenseService.deleteOther(id);
        return ResponseEntity.noContent().build();
    }
}