import axios from 'axios';

// BACKEND URL
const VEHICLE_BASE_URL = "http://localhost:8080/api/vehicles";
const EXPENSE_BASE_URL = "http://localhost:8080/api/expenses";

// --- VEHICLE  ---

// ADD
export const addVehicle = (vehicleData) => {
    return axios.post(`${VEHICLE_BASE_URL}/add`, vehicleData);
};

// GET
export const getAllVehicles = () => {
    return axios.get(`${VEHICLE_BASE_URL}/view`);
};

// DELETE
export const deleteVehicle = (id) => {
    return axios.delete(`${VEHICLE_BASE_URL}/${id}`);
};

// GET FORM ID
export const getVehicleById = (id) => {
    return axios.get(`${VEHICLE_BASE_URL}/${id}`);
};

// UPDTAE
export const updateVehicle = (id, vehicleData) => {
    return axios.put(`${VEHICLE_BASE_URL}/update/${id}`, vehicleData);
};


// --- FUEL EXPENSE  ---

// ADD
export const addFuelExpense = (fuelData) => {
    return axios.post(`${EXPENSE_BASE_URL}/fuel`, fuelData);
};

// GET
export const getFuelByVehicle = (vehicleId) => {
    return axios.get(`${EXPENSE_BASE_URL}/fuel/${vehicleId}`);
};

// DELETE
export const deleteFuelExpense = (id) => {
    return axios.delete(`${EXPENSE_BASE_URL}/fuel/${id}`);
};


// --- OTHER EXPENSE  ---

// ADD
export const addOtherExpense = (otherData) => {
    return axios.post(`${EXPENSE_BASE_URL}/other`, otherData);
};

//GET
export const getOtherByVehicle = (vehicleId) => {
    return axios.get(`${EXPENSE_BASE_URL}/other/${vehicleId}`);
};

// dELETE
export const deleteOtherExpense = (id) => {
    return axios.delete(`${EXPENSE_BASE_URL}/other/${id}`);
};