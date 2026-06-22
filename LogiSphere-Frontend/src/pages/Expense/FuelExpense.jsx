import React from 'react';

const FuelExpense = () => {
    return (
        <div className="container mt-4 bg-white p-4 shadow-sm">
            <h4 className="bg-warning p-2 text-center">Add Fuel Expense</h4>
            <form className="row g-3 mt-2">
                <div className="col-md-4"><label>Fuel Type</label><select className="form-select"><option>Diesel</option><option>Petrol</option></select></div>
                <div className="col-md-4"><label>Expense Time</label><input type="datetime-local" className="form-control" /></div>
                <div className="col-md-4"><label>Vendor Name</label><input type="text" className="form-control" /></div>
                <div className="col-md-4"><label>Starting KM</label><input type="number" className="form-control" /></div>
                <div className="col-md-4"><label>Current KM</label><input type="number" className="form-control" /></div>
                <div className="col-md-4"><label>Amount</label><input type="number" className="form-control" /></div>
                {/* नवीन ॲड केलेली फील्ड्स */}
                <div className="col-md-4"><label>Payment Mode</label><select className="form-select"><option>Cash</option><option>Online</option></select></div>
                <div className="col-md-4"><label>Receipt (Upload)</label><input type="file" className="form-control" /></div>
                <div className="col-12 text-center mt-3"><button className="btn btn-warning px-5">Add Fuel Expense</button></div>
            </form>
        </div>
    );
};
export default FuelExpense;