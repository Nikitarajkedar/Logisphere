import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getVehicleById, updateVehicle } from '../../services/ApiService';

const UpdateVehicle = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [vehicle, setVehicle] = useState({
        vehicleName: '', vehicleNumber: '', companyName: '', passingType: '',
        registrationNo: '', insuranceStartDate: '', insuranceExpiryDate: '',
        smokeTestExpiry: '', permitNumber: '', permitExpiryDate: '',
        gearBoxExpiryDate: '', oilChangeDate: '', purchaseDate: '', remark: ''
    });

    useEffect(() => {
        getVehicleById(id).then(res => setVehicle(res.data));
    }, [id]);

    const handleChange = (e) => {
        setVehicle({ ...vehicle, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateVehicle(id, vehicle);
            alert("Vehicle Updated Successfully!");
            navigate(`/vehicle/detail/${id}`);
        } catch (error) {
            console.error("Error updating:", error);
        }
    };

    return (
        <div className="container mt-4 bg-white p-4 shadow-sm">
            <h4 className="bg-warning p-2 text-center text-dark">Update Vehicle</h4>
            <form className="row g-3 mt-2" onSubmit={handleSubmit}>
                <div className="col-md-3"><label>Vehicle Name</label><input type="text" name="vehicleName" value={vehicle.vehicleName} className="form-control" onChange={handleChange} /></div>
                <div className="col-md-3"><label>Vehicle Number</label><input type="text" name="vehicleNumber" value={vehicle.vehicleNumber} className="form-control" onChange={handleChange} /></div>
                {/* अशाच प्रकारे सर्व फिल्ड्समध्ये value={vehicle.fieldName} वापरा */}
                <div className="col-12 text-center mt-4">
                    <button type="submit" className="btn btn-warning px-5">Update Vehicle</button>
                </div>
            </form>
        </div>
    );
};
export default UpdateVehicle;