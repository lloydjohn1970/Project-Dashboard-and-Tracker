import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Import useAuth

const EmployeeLayout = () => {
    const { logout, username } = useAuth(); // Get logout function and username
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/', { replace: true }); // Redirect to login page after logout
    };

    return (
        <div className="bg-gray-100 min-h-screen">
            {/* Simple Header */}
            <header className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h1 className="text-xl font-bold text-gray-800">
                        Employee Portal
                    </h1>
                    <div className="flex items-center space-x-4">
                        <span className="text-gray-600">Welcome, {username}</span>
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg text-sm"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Main content area where the dashboard will be rendered */}
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default EmployeeLayout;