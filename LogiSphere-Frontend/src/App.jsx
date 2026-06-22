import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './components/auth/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Layout from './components/layout/Layout'; // 1. Import your Layout component
import AddVehicle from './pages/Vehicle/AddVehicle';
import VehicleView from './pages/Vehicle/VehicleView';
import VehicleDetail from './pages/Vehicle/VehicleDetail';
import FuelExpense from './pages/Expense/FuelExpense';
import OtherExpense from './pages/Expense/OtherExpense';
import UpdateVehicle from './pages/Vehicle/UpdateVehicle';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        
        {/* 2. Wrap Dashboard inside Layout */}
        <Route path="/dashboard" element={
            <Layout>
            <Dashboard />
          </Layout>
        } />
        <Route path="/vehicle/add" element={<Layout><AddVehicle /></Layout>} />
        <Route path="/vehicle/view" element={<Layout><VehicleView /></Layout>} />
        <Route path="/vehicle/detail/:id" element={<Layout><VehicleDetail /></Layout>} />
         <Route path="/expense/fuel" element={<Layout><FuelExpense /></Layout>} />
        <Route path="/expense/other" element={<Layout><OtherExpense /></Layout>} />
        <Route path="/vehicle/update/:id" element={<Layout><UpdateVehicle /></Layout>} />

      </Routes>
    </Router>
  );
}

export default App;