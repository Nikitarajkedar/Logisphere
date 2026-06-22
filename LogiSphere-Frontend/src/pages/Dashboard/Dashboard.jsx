import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const Dashboard = () => {
    // Initializing state with dummy data
    const [stats, setStats] = useState({
        totalOrders: 0,
        totalRevenue: 0,
        pendingPayments: 0
    });

    useEffect(() => {
        // Fetching stats from backend
        const fetchStats = async () => {
            try {
                const res = await axios.get("http://localhost:8080/api/dashboard/stats");
                setStats(res.data);
            } catch (error) {
                console.log("Backend not connected, using dummy data...");
                // Setting dummy data if API fails
                setStats({ 
                    totalOrders: 15, 
                    totalRevenue: 45000, 
                    pendingPayments: 8500 
                });
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="container mt-5">
            <h2 className="mb-4 text-center">Logisphere Dashboard</h2>
            
            {/* Statistics Cards */}
            <div className="row">
                <div className="col-md-4">
                    <div className="card text-center shadow p-4 border-warning">
                        <h5>Today's Orders</h5>
                        <h3>{stats.totalOrders}</h3>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card text-center shadow p-4 border-success">
                        <h5>Total Revenue</h5>
                        <h3>₹ {stats.totalRevenue}</h3>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card text-center shadow p-4 border-danger">
                        <h5>Pending Payments</h5>
                        <h3>₹ {stats.pendingPayments}</h3>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;