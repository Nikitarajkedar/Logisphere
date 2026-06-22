package com.LogiSphere.service;

import com.LogiSphere.entity.FuelExpense;
import com.LogiSphere.entity.OtherExpense;
import java.util.List;

public interface ExpenseService {
    // Fuel Expense Methods
    FuelExpense saveFuel(FuelExpense exp);
    List<FuelExpense> getFuelByVehicle(Long vehicleId);
    void deleteFuel(Long id);

    // Other Expense Methods
    OtherExpense saveOther(OtherExpense exp);
    List<OtherExpense> getOtherByVehicle(Long vehicleId);
    void deleteOther(Long id);
}