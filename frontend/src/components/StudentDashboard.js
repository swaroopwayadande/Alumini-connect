import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUserGraduate, FaBell, FaSearch, FaBook, FaUsers, FaBriefcase, FaCalendar, FaSignOutAlt, FaCog } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
    const [user, setUser] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const userData = localStorage.getItem('user');
        const token = localStorage.getItem('token');
        
        if (!userData || !token) {
            navigate('/login');
            return;
        }

        setUser(JSON.parse(userData));
        
        // Mock notifications
        setNotifications([
            { id: 1, message: 'New internship opportunity available', time: '2 hours ago', type: 'opportunity' },
            { id: 2, message: 'Alumni meet scheduled for next week', time: '1 day ago', type: 'event' },
            { id: 3, message: 'Your profile has been viewed by 5 alumni', time: '2 days ago', type: 'profile' }
        ]);
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!user) {
        return <div>Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <FaUserGraduate className="h-8 w-8 text-blue-600" />
                            <h1 className="ml-3 text-xl font-semibold text-gray-900">Student Dashboard</h1>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <FaBell className="h-6 w-6 text-gray-400 cursor-pointer hover:text-blue-600" />
                                {notifications.length > 0 && (
                                    <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                                        {notifications.length}
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center space-x-2">
                                <img 
                                    className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold"
                                    src={`https://ui-avatars.com/api/?name=${user.fullName}&background=3B82F6&color=fff`}
                                    alt={user.fullName}
                                />
                                <span className="text-sm font-medium text-gray-700">{user.fullName}</span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex items-center space-x-1 text-gray-500 hover:text-red-600 transition-colors"
                            >
                                <FaSignOutAlt className="h-4 w-4" />
                                <span className="text-sm">Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Welcome Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-8"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                        Welcome back, {user.fullName}!
                    </h2>
                    <p className="text-gray-600">
                        {user.degree} • {user.branch} • Year {user.year}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Quick Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-6"
                        >
                            <div className="bg-white rounded-xl shadow-sm p-6 border">
                                <div className="flex items-center">
                                    <div className="p-3 bg-blue-100 rounded-lg">
                                        <FaUsers className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Alumni Connections</p>
                                        <p className="text-2xl font-bold text-gray-900">24</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-sm p-6 border">
                                <div className="flex items-center">
                                    <div className="p-3 bg-green-100 rounded-lg">
                                        <FaBriefcase className="h-6 w-6 text-green-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Opportunities</p>
                                        <p className="text-2xl font-bold text-gray-900">12</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-sm p-6 border">
                                <div className="flex items-center">
                                    <div className="p-3 bg-purple-100 rounded-lg">
                                        <FaCalendar className="h-6 w-6 text-purple-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Events</p>
                                        <p className="text-2xl font-bold text-gray-900">8</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Recent Opportunities */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="bg-white rounded-xl shadow-sm border"
                        >
                            <div className="p-6 border-b">
                                <h3 className="text-lg font-semibold text-gray-900">Recent Opportunities</h3>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <h4 className="font-medium text-gray-900">Software Engineering Intern</h4>
                                        <p className="text-sm text-gray-600">Google • Remote</p>
                                    </div>
                                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                                        Apply
                                    </button>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <h4 className="font-medium text-gray-900">Data Science Fellowship</h4>
                                        <p className="text-sm text-gray-600">Microsoft • Seattle</p>
                                    </div>
                                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                                        Apply
                                    </button>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <h4 className="font-medium text-gray-900">Product Management Intern</h4>
                                        <p className="text-sm text-gray-600">Amazon • Bangalore</p>
                                    </div>
                                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                                        Apply
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                        {/* Upcoming Events */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="bg-white rounded-xl shadow-sm border"
                        >
                            <div className="p-6 border-b">
                                <h3 className="text-lg font-semibold text-gray-900">Upcoming Events</h3>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-blue-600">15</div>
                                        <div className="text-xs text-gray-500">DEC</div>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-medium text-gray-900">Alumni Networking Meet</h4>
                                        <p className="text-sm text-gray-600">Virtual • 6:00 PM IST</p>
                                    </div>
                                    <button className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                                        Join
                                    </button>
                                </div>
                                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-blue-600">20</div>
                                        <div className="text-xs text-gray-500">DEC</div>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-medium text-gray-900">Career Guidance Workshop</h4>
                                        <p className="text-sm text-gray-600">Campus • 2:00 PM IST</p>
                                    </div>
                                    <button className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                                        Join
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Notifications */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="bg-white rounded-xl shadow-sm border"
                        >
                            <div className="p-6 border-b">
                                <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
                            </div>
                            <div className="p-6 space-y-4">
                                {notifications.map((notification) => (
                                    <div key={notification.id} className="flex items-start space-x-3">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                        <div className="flex-1">
                                            <p className="text-sm text-gray-900">{notification.message}</p>
                                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Quick Actions */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="bg-white rounded-xl shadow-sm border"
                        >
                            <div className="p-6 border-b">
                                <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
                            </div>
                            <div className="p-6 space-y-3">
                                <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                                    <FaSearch className="h-5 w-5 text-blue-600" />
                                    <span className="text-sm font-medium text-gray-700">Search Alumni</span>
                                </button>
                                <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                                    <FaBook className="h-5 w-5 text-green-600" />
                                    <span className="text-sm font-medium text-gray-700">Browse Resources</span>
                                </button>
                                <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                                    <FaCog className="h-5 w-5 text-gray-600" />
                                    <span className="text-sm font-medium text-gray-700">Update Profile</span>
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard; 