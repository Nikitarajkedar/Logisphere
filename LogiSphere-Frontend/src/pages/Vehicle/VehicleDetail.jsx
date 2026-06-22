import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getVehicleById } from '../../services/ApiService';
import FuelExpense from '../Expense/FuelExpense';
import OtherExpense from '../Expense/OtherExpense';

const VehicleDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [vehicle, setVehicle] = useState(null);
    const [showFuel, setShowFuel] = useState(false);
    const [showOther, setShowOther] = useState(false);

    // useCallback मुळे फंक्शनचा संदर्भ (reference) बदलत नाही, लूप थांबतो
    const fetchDetails = useCallback(async () => {
        try {
            const response = await getVehicleById(id);
            setVehicle(response.data);
        } catch (error) {
            console.error("Error fetching vehicle details:", error);
        }
    }, [id]);

    useEffect(() => {
        let isMounted = true; // कंपोनंट अनमाउंट झाल्यास लूप टाळण्यासाठी
        
        if (isMounted) {
            fetchDetails();
        }
        
        return () => { isMounted = false; }; // क्लीनअप फंक्शन
    }, [fetchDetails]);

    if (!vehicle) return <div className="text-center mt-5">Loading...</div>;

    return (
        <div className="container mt-4">
            {/* बाकीचा तुमचा मूळ कोड जसाच्या तसा ठेवा... */}
            <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>&larr; Back</button>

            <div className="card shadow p-4">
                <h4 className="bg-warning p-2 text-center text-dark">Vehicle: {vehicle.vehicleName}</h4>
                
                <div className="row mt-3">
                    <div className="col-md-4">
                        <h5>Basic Information</h5>
                        <p><strong>Name:</strong> {vehicle.vehicleName}<br/>
                           <strong>Vehicle No:</strong> {vehicle.vehicleNumber}<br/>
                           <strong>Company:</strong> {vehicle.companyName}<br/>
                           <strong>Registration:</strong> {vehicle.registrationNo}</p>
                    </div>

                    <div className="col-md-4">
                        <h5>Documents & Expiry</h5>
                        <p><strong>Insurance:</strong> {vehicle.insuranceExpiryDate}<br/>
                           <strong>Permit:</strong> {vehicle.permitExpiryDate}<br/>
                           <strong>Oil Change:</strong> {vehicle.oilChangeDate}</p>
                    </div>

                    <div className="col-md-4">
                        <h5>Driver & Assignment</h5>
                        <p><strong>Status:</strong> <span className={`badge ${vehicle.isAssigned ? 'bg-danger' : 'bg-success'}`}>
                            {vehicle.isAssigned ? 'Assigned' : 'Available'}
                        </span></p>
                        
                        {vehicle.isAssigned && vehicle.driver ? (
                            <div className="p-2 border bg-light">
                                <strong>Name:</strong> {vehicle.driver.name || "N/A"}<br/>
                                <strong>License:</strong> {vehicle.driver.licenseNumber || "N/A"}<br/>
                                <strong>Mobile:</strong> {vehicle.driver.mobile || "N/A"}<br/>
                                {vehicle.driver.licenseDocumentPath && (
                                    <a href={vehicle.driver.licenseDocumentPath} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary mt-1">
                                        View License Doc
                                    </a>
                                )}
                            </div>
                        ) : (
                            <p className="text-muted">No driver assigned.</p>
                        )}
                    </div>
                </div>

                <div className="row mt-3 border-top pt-3">
                    <div className="col-md-12">
                        <h5>Specifications</h5>
                        <p>GVW: {vehicle.gvw} Tons | Payload: {vehicle.payloadCapacity} Tons | Capacity: {vehicle.seatingCapacity} Seats</p>
                    </div>
                </div>

                <div className="mt-4 border-top pt-3 text-center">
                    <button className="btn btn-warning me-2" onClick={() => setShowFuel(true)}>Add Fuel Expense</button>
                    <button className="btn btn-warning me-2" onClick={() => setShowOther(true)}>Add Other Expense</button>
                    <button className="btn btn-info me-2" onClick={() => navigate(`/vehicle/update/${id}`)}>Update Details</button>
                </div>
            </div>

            {/* Modals */}
            {showFuel && (
                <div className="modal d-block" style={{backgroundColor:'rgba(0,0,0,0.5)'}}>
                    <div className="modal-dialog"><div className="modal-content"><div className="modal-header">
                        <h5 className="modal-title">Add Fuel Expense</h5>
                        <button className="btn-close" onClick={() => setShowFuel(false)}></button>
                    </div>
                    <div className="modal-body"><FuelExpense vehicleId={id} onClose={() => setShowFuel(false)} /></div>
                    </div></div>
                </div>
            )}

            {showOther && (
                <div className="modal d-block" style={{backgroundColor:'rgba(0,0,0,0.5)'}}>
                    <div className="modal-dialog"><div className="modal-content"><div className="modal-header">
                        <h5 className="modal-title">Add Other Expense</h5>
                        <button className="btn-close" onClick={() => setShowOther(false)}></button>
                    </div>
                    <div className="modal-body"><OtherExpense vehicleId={id} onClose={() => setShowOther(false)} /></div>
                    </div></div>
                </div>
            )}
        </div>
    );
};

export default VehicleDetail;