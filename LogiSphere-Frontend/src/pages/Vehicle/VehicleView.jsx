import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllVehicles, deleteVehicle } from '../../services/ApiService';

const VehicleView = () => {
    const [vehicles, setVehicles] = useState([]);
    const navigate = useNavigate();

    const fetchVehicles = async () => {
        try {
            const response = await getAllVehicles();
            setVehicles(response.data);
        } catch (error) {
            console.error("Error fetching vehicles:", error);
        }
    };

    useEffect(() => {
        fetchVehicles();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this vehicle?")) {
            await deleteVehicle(id);
            fetchVehicles();
        }
    };

    return (
        <div className="container mt-4">
            {/* बटणांसाठी एक रो (Row) */}
            <div className="d-flex justify-content-between mb-3">
                {/* Back Button - मागील पेजवर जाण्यासाठी */}
                <button className="btn btn-secondary" onClick={() => navigate(-1)}>
                    &larr; Back
                </button>

                {/* Add Vehicle Button - /vehicle/add वर जाण्यासाठी */}
                <button className="btn btn-primary" onClick={() => navigate('/vehicle/add')}>
                    + Add New Vehicle
                </button>
            </div>

            <h4 className="bg-warning p-2 text-center">All Vehicles</h4>
            
            <div className="table-responsive">
                <table className="table table-bordered table-striped mt-3">
                    <thead className="table-dark">
                        <tr>
                            <th>Name</th>
                            <th>Vehicle No.</th>
                            <th>Company</th>
                            <th>Reg. No.</th>
                            <th>Insurance Exp.</th>
                            <th>Permit No.</th>
                            <th>Permit Exp.</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {vehicles.map((v) => (
                            <tr key={v.id}>
                                <td>{v.vehicleName}</td>
                                <td>{v.vehicleNumber}</td>
                                <td>{v.companyName}</td>
                                <td>{v.registrationNo}</td>
                                <td>{v.insuranceExpiryDate}</td>
                                <td>{v.permitNumber}</td>
                                <td>{v.permitExpiryDate}</td>
                                <td>
                                    <span className={`badge ${v.isAssigned ? 'bg-danger' : 'bg-success'}`}>
                                        {v.isAssigned ? 'Assigned' : 'Available'}
                                    </span>
                                </td>
                                <td>
                                    <button 
                                        className="btn btn-sm btn-info me-1" 
                                        onClick={() => navigate(`/vehicle/detail/${v.id}`)}
                                    >
                                        View
                                    </button>
                                    <button 
                                        className="btn btn-sm btn-danger" 
                                        onClick={() => handleDelete(v.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default VehicleView;