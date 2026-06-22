import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
    const [openMenu, setOpenMenu] = useState(null);

    const toggleMenu = (menu) => {
        setOpenMenu(openMenu === menu ? null : menu);
    };

    // सर्व मॉड्यूल्सची यादी (Add आणि View बटन्ससह)
    const modules = [
        { name: 'Vehicle', icon: 'bi-truck', key: 'vehicle', sub: [{ n: 'Add', p: '/vehicle/add' }, { n: 'View', p: '/vehicle/view' }] },
        { name: 'Transporter', icon: 'bi-person-badge', key: 'transporter', sub: [{ n: 'Add', p: '/transporter/add' }, { n: 'View', p: '/transporter/view' }] },
        { name: 'Employee', icon: 'bi-people', key: 'employee', sub: [{ n: 'Add', p: '/employee/add' }, { n: 'View', p: '/employee/view' }] },
        { name: 'Client', icon: 'bi-person-check', key: 'client', sub: [{ n: 'Add', p: '/client/add' }, { n: 'View', p: '/client/view' }] },
        { name: 'Order Booking', icon: 'bi-cart', key: 'order', sub: [{ n: 'Add', p: '/order/add' }, { n: 'View', p: '/order/view' }] },
    ];

    return (
        <div style={{ width: '250px', backgroundColor: '#ffc107', height: '100vh', padding: '20px' }}>
            <h3 className="text-center mb-4" style={{ fontWeight: 'bold' }}>Logisphere</h3>
            <hr />
            <ul className="nav flex-column">
                {/* Home आणि Dashboard */}
                <li className="nav-item mb-2"><Link to="/dashboard" className="nav-link text-dark"><i className="bi bi-house me-2"></i> Home</Link></li>
                <li className="nav-item mb-2"><Link to="/dashboard" className="nav-link text-dark"><i className="bi bi-speedometer2 me-2"></i> Dashboard</Link></li>

                {/* डायनॅमिक मॉड्यूल्स (Transporter आणि इतर) */}
                {modules.map((m) => (
                    <li className="nav-item mb-2" key={m.key}>
                        <div className="nav-link text-dark" onClick={() => toggleMenu(m.key)} style={{ cursor: 'pointer', fontWeight: '500' }}>
                            <i className={`bi ${m.icon} me-2`}></i> {m.name} 
                            <i className={`bi bi-chevron-${openMenu === m.key ? 'up' : 'down'} float-end`}></i>
                        </div>
                        {openMenu === m.key && (
                            <ul className="list-unstyled ps-4">
                                {m.sub.map((s) => (
                                    <li key={s.n}><Link to={s.p} className="nav-link text-dark py-1">- {s.n}</Link></li>
                                ))}
                            </ul>
                        )}
                    </li>
                ))}

                {/* Logout */}
                <li className="nav-item mt-4"><Link to="/" className="nav-link text-dark"><i className="bi bi-box-arrow-right me-2"></i> Logout</Link></li>
            </ul>
        </div>
    );
};

export default Sidebar;