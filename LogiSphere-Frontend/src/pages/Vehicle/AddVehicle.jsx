import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. useNavigate import
import { addVehicle } from '../../services/ApiService';

const AddVehicle = () => {
    const navigate = useNavigate(); // 2. initialize hook
    const initialState = {
        vehicleName: '', vehicleNumber: '', companyName: '', passingType: '',
        registrationNo: '', insuranceStartDate: '', insuranceExpiryDate: '',
        smokeTestExpiry: '', permitNumber: '', permitExpiryDate: '',
        gearBoxExpiryDate: '', oilChangeDate: '', purchaseDate: '', 
        remark: '', documentPath: '', gvw: '', payloadCapacity: '', seatingCapacity: '',
        cargoLength: '', cargoWidth: '', cargoHeight: ''
    };

    const [vehicle, setVehicle] = useState(initialState);

    const handleChange = (e) => {
        setVehicle({ ...vehicle, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await addVehicle(vehicle);
            alert("Vehicle added successfully!");
            setVehicle(initialState);
            navigate('/vehicle/view'); // गाडी ॲड झाल्यावर लिस्ट पेजवर पाठवण्यासाठी
        } catch (error) {
            console.error("Error:", error);
            alert("Failed to add vehicle.");
        }
    };

    return (
        <div className="container mt-4 bg-white p-4 shadow-sm">
            {/* Back Button */}
            <div className="mb-3">
                <button 
                    className="btn btn-secondary" 
                    onClick={() => navigate('/dashboard')} // डॅशबोर्डवर जाण्यासाठी
                >
                    &larr; Back to Dashboard
                </button>
            </div>

            <h4 className="bg-warning p-2 text-center text-dark">Add New Vehicle</h4>
            
            <form className="row g-3 mt-2" onSubmit={handleSubmit}>
                {/* फॉर्म फील्ड्स तशीच राहतील */}
                <div className="col-md-3"><label>Vehicle Name</label><input type="text" name="vehicleName" value={vehicle.vehicleName} className="form-control" onChange={handleChange} required /></div>
                <div className="col-md-3"><label>Vehicle Number</label><input type="text" name="vehicleNumber" value={vehicle.vehicleNumber} className="form-control" onChange={handleChange} required /></div>
                <div className="col-md-3"><label>Company Name</label><input type="text" name="companyName" value={vehicle.companyName} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-3"><label>Passing Type</label><input type="text" name="passingType" value={vehicle.passingType} className="form-control" onChange={handleChange} /></div>

                <div className="col-md-3"><label>Registration No.</label><input type="text" name="registrationNo" value={vehicle.registrationNo} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-3"><label>Insurance Start</label><input type="date" name="insuranceStartDate" value={vehicle.insuranceStartDate} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-3"><label>Insurance Expiry</label><input type="date" name="insuranceExpiryDate" value={vehicle.insuranceExpiryDate} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-3"><label>Smoke Test Expiry</label><input type="date" name="smokeTestExpiry" value={vehicle.smokeTestExpiry} className="form-control" onChange={handleChange} /></div>

                <div className="col-md-3"><label>Permit Number</label><input type="text" name="permitNumber" value={vehicle.permitNumber} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-3"><label>Permit Expiry</label><input type="date" name="permitExpiryDate" value={vehicle.permitExpiryDate} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-3"><label>Gear Box Expiry</label><input type="date" name="gearBoxExpiryDate" value={vehicle.gearBoxExpiryDate} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-3"><label>Oil Change Date</label><input type="date" name="oilChangeDate" value={vehicle.oilChangeDate} className="form-control" onChange={handleChange} /></div>

                <h5 className="mt-4 text-secondary">Vehicle Capacity & Dimensions</h5>
                <div className="col-md-2"><label>GVW (Tons)</label><input type="number" name="gvw" value={vehicle.gvw} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-2"><label>Payload (Tons)</label><input type="number" name="payloadCapacity" value={vehicle.payloadCapacity} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-2"><label>Seating Cap.</label><input type="number" name="seatingCapacity" value={vehicle.seatingCapacity} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-2"><label>Length (ft)</label><input type="number" name="cargoLength" value={vehicle.cargoLength} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-2"><label>Width (ft)</label><input type="number" name="cargoWidth" value={vehicle.cargoWidth} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-2"><label>Height (ft)</label><input type="number" name="cargoHeight" value={vehicle.cargoHeight} className="form-control" onChange={handleChange} /></div>

                <div className="col-md-4"><label>Purchase Date</label><input type="date" name="purchaseDate" value={vehicle.purchaseDate} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-4"><label>Remark</label><input type="text" name="remark" value={vehicle.remark} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-4"><label>Upload Documents</label><input type="file" className="form-control" /></div>

                <div className="col-12 text-center mt-4">
                    <button type="submit" className="btn btn-warning px-5">Add Vehicle</button>
                </div>
            </form>
        </div>
    );
};

export default AddVehicle;