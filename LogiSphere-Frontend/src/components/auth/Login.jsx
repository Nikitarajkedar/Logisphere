import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Imported useNavigate
import 'bootstrap/dist/css/bootstrap.min.css';

const Login = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const navigate = useNavigate(); // 2. Initialized the navigate hook

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleLogin = (e) => {
        e.preventDefault();
        
        // Hardcoded authentication logic
        if (credentials.username === 'admin' && credentials.password === 'admin@123') {
            alert('Welcome to Logisphere!');
            navigate('/dashboard'); // 3. Redirect to the dashboard path
        } else {
            alert('Wrong Username And Password!');
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h3 className="text-center mb-4">Logisphere</h3>
                            <form onSubmit={handleLogin}>
                                <div className="mb-3">
                                    <label className="form-label">Username</label>
                                    <input 
                                        type="text" 
                                        name="username" 
                                        className="form-control" 
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input 
                                        type="password" 
                                        name="password" 
                                        className="form-control" 
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary w-100">Login</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;