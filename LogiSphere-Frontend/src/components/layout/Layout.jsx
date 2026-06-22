import React from 'react';
import Sidebar from './Sidebar'; 

const Layout = ({ children }) => {
  return (
    <div className="d-flex">
      <div style={{ width: '250px', flexShrink: 0 }}>
        <Sidebar />
      </div>
      
      
      <div className="flex-grow-1" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
        <div className="p-4">
          {children} 
        </div>
      </div>
    </div>
  );
};

export default Layout;