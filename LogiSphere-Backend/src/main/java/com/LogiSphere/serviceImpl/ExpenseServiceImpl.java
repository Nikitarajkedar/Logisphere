package com.LogiSphere.serviceImpl;

import com.LogiSphere.entity.FuelExpense;
import com.LogiSphere.entity.OtherExpense;
import com.LogiSphere.repository.FuelExpenseRepository;
import com.LogiSphere.repository.OtherExpenseRepository;
import com.LogiSphere.service.ExpenseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ExpenseServiceImpl implements ExpenseService {

    @Autowired private FuelExpenseRepository fuelRepo;
    @Autowired private OtherExpenseRepository otherRepo;

    @Override
    public FuelExpense saveFuel(FuelExpense exp) { return fuelRepo.save(exp); }

    @Override
    public List<FuelExpense> getFuelByVehicle(Long vehicleId) { return fuelRepo.findByVehicleId(vehicleId); }

    @Override
    public void deleteFuel(Long id) { fuelRepo.deleteById(id); }

    @Override
    public OtherExpense saveOther(OtherExpense exp) { return otherRepo.save(exp); }

    @Override
    public List<OtherExpense> getOtherByVehicle(Long vehicleId) { return otherRepo.findByVehicleId(vehicleId); }

    @Override
    public void deleteOther(Long id) { otherRepo.deleteById(id); }
}