import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUserGraduate, FaUserTie, FaEnvelope, FaLock, FaIdCard, FaShieldAlt } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginPage = () => {
    const [role, setRole] = useState('student');
    const [loginMethod, setLoginMethod] = useState('email');
    const [formData, setFormData] = useState({
        email: '',
        prn: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const loginData = {
                emailOrPrn: loginMethod === 'email' ? formData.email : formData.prn,
                password: formData.password,
                role: role
            };

            const response = await axios.post('http://localhost:8080/api/auth/login', loginData);
            
            if (response.data.success) {
                // Store token and user data
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                
                // Redirect based on role
                if (response.data.user.role === 'student') {
                    navigate('/student-dashboard');
                } else {
                    navigate('/alumni-dashboard');
                }
            } else {
                setError(response.data.message);
            }
        } catch (error) {
            console.error('Login error:', error);
            if (error.response && error.response.data) {
                setError(error.response.data.message || 'Login failed');
            } else {
                setError('Network error. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
            <div className="w-full max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white rounded-3xl shadow-2xl overflow-hidden"
                >
                    <div className="flex flex-col lg:flex-row min-h-[600px]">
                        {/* Left Panel - Branding */}
                        <div className="lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-12 flex flex-col justify-center relative overflow-hidden">
                            {/* Background Pattern */}
                            <div className="absolute inset-0 opacity-10">
                                <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full"></div>
                                <div className="absolute bottom-20 right-10 w-16 h-16 border-2 border-white rounded-full"></div>
                                <div className="absolute top-1/2 left-1/4 w-12 h-12 border-2 border-white rounded-full"></div>
                            </div>
                            
                            <motion.div
                                initial={{ x: -50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="relative z-10"
                            >
                                <div className="mb-8">
                                    <h1 className="text-5xl font-bold text-white mb-4 leading-tight">
                                        Welcome Back
                                    </h1>
                                    <p className="text-blue-100 text-lg leading-relaxed">
                                        Connect with your academic network. Access resources, mentorship, and opportunities.
                                    </p>
                                </div>
                                
                                <div className="space-y-4">
                                    <div className="flex items-center text-blue-100">
                                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                                            <FaUserGraduate className="text-white text-sm" />
                                        </div>
                                        <span>Connect with peers and mentors</span>
                                    </div>
                                    <div className="flex items-center text-blue-100">
                                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                                            <FaUserTie className="text-white text-sm" />
                                        </div>
                                        <span>Access exclusive resources</span>
                                    </div>
                                    <div className="flex items-center text-blue-100">
                                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                                            <FaEnvelope className="text-white text-sm" />
                                        </div>
                                        <span>Stay updated with opportunities</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Panel - Login Form */}
                        <div className="lg:w-1/2 p-12 flex flex-col justify-center">
                            <motion.div
                                initial={{ x: 50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                            >
                                <div className="mb-8">
                                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Sign In</h2>
                                    <p className="text-gray-600">Access your account to continue</p>
                                </div>

                                {/* Error Message */}
                                {error && (
                                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                                        <p className="text-red-600 text-sm">{error}</p>
                                    </div>
                                )}

                                {/* Role Selector */}
                                <div className="mb-8">
                                    <label className="block text-sm font-medium text-gray-700 mb-3">I am a:</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            type="button"
                                            onClick={() => setRole('student')}
                                            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all duration-200 font-medium ${
                                                role === 'student' 
                                                    ? 'border-blue-500 bg-blue-50 text-blue-700' 
                                                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                                            }`}
                                        >
                                            <FaUserGraduate className="text-lg" />
                                            Student
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setRole('alumni')}
                                            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all duration-200 font-medium ${
                                                role === 'alumni' 
                                                    ? 'border-blue-500 bg-blue-50 text-blue-700' 
                                                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                                            }`}
                                        >
                                            <FaUserTie className="text-lg" />
                                            Alumni
                                        </button>
                                    </div>
                                </div>

                                {/* Login Method Selector */}
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-3">Login with:</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            type="button"
                                            onClick={() => setLoginMethod('email')}
                                            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all duration-200 font-medium ${
                                                loginMethod === 'email' 
                                                    ? 'border-green-500 bg-green-50 text-green-700' 
                                                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                                            }`}
                                        >
                                            <FaEnvelope className="text-lg" />
                                            Email
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setLoginMethod('prn')}
                                            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all duration-200 font-medium ${
                                                loginMethod === 'prn' 
                                                    ? 'border-green-500 bg-green-50 text-green-700' 
                                                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                                            }`}
                                        >
                                            <FaIdCard className="text-lg" />
                                            PRN
                                        </button>
                                    </div>
                                </div>

                                {/* Login Form */}
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            {loginMethod === 'email' ? 'Email Address' : 'PRN Number'}
                                        </label>
                                        <div className="relative">
                                            {loginMethod === 'email' ? (
                                                <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                            ) : (
                                                <FaIdCard className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                            )}
                                            <input 
                                                type={loginMethod === 'email' ? 'email' : 'text'}
                                                name={loginMethod === 'email' ? 'email' : 'prn'}
                                                value={loginMethod === 'email' ? formData.email : formData.prn}
                                                onChange={handleInputChange}
                                                placeholder={loginMethod === 'email' ? 'Enter your email' : 'Enter your PRN'}
                                                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                required
                                                disabled={loading}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Password
                                        </label>
                                        <div className="relative">
                                            <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                            <input 
                                                type="password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleInputChange}
                                                placeholder="Enter your password"
                                                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                required
                                                disabled={loading}
                                            />
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <label className="flex items-center">
                                            <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" disabled={loading} />
                                            <span className="ml-2 text-sm text-gray-600">Remember me</span>
                                        </label>
                                        <Link to="/forgot-password" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                                            Forgot password?
                                        </Link>
                                    </div>

                                    <motion.button
                                        type="submit"
                                        whileHover={{ scale: loading ? 1 : 1.02 }}
                                        whileTap={{ scale: loading ? 1 : 0.98 }}
                                        disabled={loading}
                                        className={`w-full py-4 rounded-xl font-semibold text-lg shadow-lg transition-all duration-200 ${
                                            loading 
                                                ? 'bg-gray-400 text-white cursor-not-allowed' 
                                                : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:shadow-xl'
                                        }`}
                                    >
                                        {loading ? 'Signing In...' : 'Sign In'}
                                    </motion.button>
                                </form>

                                <div className="mt-8 text-center">
                                    <p className="text-gray-600">
                                        Don't have an account?{' '}
                                        <Link to="/signup" className="text-blue-600 hover:text-blue-700 font-semibold">
                                            Sign up here
                                        </Link>
                                    </p>
                                    <div className="mt-4 pt-4 border-t border-gray-200">
                                        <Link 
                                            to="/admin-login" 
                                            className="text-sm text-gray-500 hover:text-gray-700 flex items-center justify-center space-x-1"
                                        >
                                            <FaShieldAlt className="text-xs" />
                                            <span>Admin Access</span>
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LoginPage;
