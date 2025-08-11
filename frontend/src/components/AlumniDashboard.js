import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUserTie, FaBell, FaSearch, FaBook, FaUsers, FaBriefcase, FaCalendar, FaSignOutAlt, FaCog, FaGraduationCap, FaHandshake } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const AlumniDashboard = () => {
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
            { id: 1, message: 'New mentorship request from John Doe', time: '1 hour ago', type: 'mentorship' },
            { id: 2, message: 'Alumni meet scheduled for next week', time: '1 day ago', type: 'event' },
            { id: 3, message: 'Your profile has been viewed by 12 students', time: '2 days ago', type: 'profile' },
            { id: 4, message: 'New job posting opportunity available', time: '3 days ago', type: 'opportunity' }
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
                            <FaUserTie className="h-8 w-8 text-blue-600" />
                            <h1 className="ml-3 text-xl font-semibold text-gray-900">Alumni Dashboard</h1>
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
                        {user.designation} at {user.companyName} • {user.degree} • {user.branch} • Passed out {user.passoutYear}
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
                                        <p className="text-sm font-medium text-gray-600">Student Connections</p>
                                        <p className="text-2xl font-bold text-gray-900">18</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-sm p-6 border">
                                <div className="flex items-center">
                                    <div className="p-3 bg-green-100 rounded-lg">
                                        <FaHandshake className="h-6 w-6 text-green-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Mentorship Sessions</p>
                                        <p className="text-2xl font-bold text-gray-900">6</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-sm p-6 border">
                                <div className="flex items-center">
                                    <div className="p-3 bg-purple-100 rounded-lg">
                                        <FaBriefcase className="h-6 w-6 text-purple-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Job Postings</p>
                                        <p className="text-2xl font-bold text-gray-900">3</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Mentorship Requests */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="bg-white rounded-xl shadow-sm border"
                        >
                            <div className="p-6 border-b">
                                <h3 className="text-lg font-semibold text-gray-900">Mentorship Requests</h3>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <h4 className="font-medium text-gray-900">John Doe</h4>
                                        <p className="text-sm text-gray-600">B.Tech • Computer Science • Year 3</p>
                                        <p className="text-sm text-gray-500 mt-1">Interested in Software Engineering career guidance</p>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">
                                            Accept
                                        </button>
                                        <button className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-400">
                                            Decline
                                        </button>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <h4 className="font-medium text-gray-900">Sarah Smith</h4>
                                        <p className="text-sm text-gray-600">B.Tech • Data Science • Year 4</p>
                                        <p className="text-sm text-gray-500 mt-1">Looking for internship opportunities</p>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">
                                            Accept
                                        </button>
                                        <button className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-400">
                                            Decline
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Job Postings */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="bg-white rounded-xl shadow-sm border"
                        >
                            <div className="p-6 border-b">
                                <h3 className="text-lg font-semibold text-gray-900">Your Job Postings</h3>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <h4 className="font-medium text-gray-900">Software Engineer</h4>
                                        <p className="text-sm text-gray-600">{user.companyName} • Full-time</p>
                                        <p className="text-sm text-gray-500 mt-1">5 applications received</p>
                                    </div>
                                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                                        View Applications
                                    </button>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <h4 className="font-medium text-gray-900">Data Analyst Intern</h4>
                                        <p className="text-sm text-gray-600">{user.companyName} • Internship</p>
                                        <p className="text-sm text-gray-500 mt-1">12 applications received</p>
                                    </div>
                                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                                        View Applications
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                        {/* Upcoming Events */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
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
                                        <div className="text-lg font-bold text-blue-600">22</div>
                                        <div className="text-xs text-gray-500">DEC</div>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-medium text-gray-900">Career Fair 2024</h4>
                                        <p className="text-sm text-gray-600">Campus • 10:00 AM IST</p>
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
                            transition={{ duration: 0.6, delay: 0.5 }}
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
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="bg-white rounded-xl shadow-sm border"
                        >
                            <div className="p-6 border-b">
                                <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
                            </div>
                            <div className="p-6 space-y-3">
                                <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                                    <FaSearch className="h-5 w-5 text-blue-600" />
                                    <span className="text-sm font-medium text-gray-700">Browse Students</span>
                                </button>
                                <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                                    <FaBriefcase className="h-5 w-5 text-green-600" />
                                    <span className="text-sm font-medium text-gray-700">Post Job Opportunity</span>
                                </button>
                                <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                                    <FaHandshake className="h-5 w-5 text-purple-600" />
                                    <span className="text-sm font-medium text-gray-700">Mentorship Program</span>
                                </button>
                                <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                                    <FaCog className="h-5 w-5 text-gray-600" />
                                    <span className="text-sm font-medium text-gray-700">Update Profile</span>
                                </button>
                            </div>
                        </motion.div>

                        {/* Profile Summary */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                            className="bg-white rounded-xl shadow-sm border"
                        >
                            <div className="p-6 border-b">
                                <h3 className="text-lg font-semibold text-gray-900">Profile Summary</h3>
                            </div>
                            <div className="p-6 space-y-3">
                                <div className="flex items-center space-x-3">
                                    <FaGraduationCap className="h-5 w-5 text-blue-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">{user.degree}</p>
                                        <p className="text-xs text-gray-500">{user.branch}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <FaBriefcase className="h-5 w-5 text-green-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">{user.designation}</p>
                                        <p className="text-xs text-gray-500">{user.companyName}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <FaCalendar className="h-5 w-5 text-purple-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Passed out</p>
                                        <p className="text-xs text-gray-500">{user.passoutYear}</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AlumniDashboard; 