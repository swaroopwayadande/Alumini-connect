import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaUserGraduate, FaUserTie, FaEnvelope, FaLock, FaPhone, FaIdCard, FaGraduationCap, FaBuilding, FaBriefcase, FaCalendarAlt } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const SignupPage = () => {
    const [role, setRole] = useState('student');
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        prn: '',
        degree: '',
        branch: '',
        year: '',
        companyName: '',
        designation: '',
        passoutYear: '',
        password: '',
        confirmPassword: ''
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
            // Validate password confirmation
            if (formData.password !== formData.confirmPassword) {
                setError('Passwords do not match');
                setLoading(false);
                return;
            }

            // Create user object for API
            const userData = {
                fullName: formData.fullName,
                email: formData.email,
                phone: formData.phone,
                prn: formData.prn,
                degree: formData.degree,
                branch: formData.branch,
                role: role,
                password: formData.password,
                confirmPassword: formData.confirmPassword
            };

            // Add role-specific fields
            if (role === 'student') {
                userData.year = parseInt(formData.year);
            } else {
                userData.companyName = formData.companyName;
                userData.designation = formData.designation;
                userData.passoutYear = parseInt(formData.passoutYear);
            }

            const response = await axios.post('http://localhost:8080/api/auth/signup', userData);
            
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
            console.error('Signup error:', error);
            if (error.response && error.response.data) {
                setError(error.response.data.message || 'Registration failed');
            } else {
                setError('Network error. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl">
            <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white rounded-3xl shadow-2xl overflow-hidden"
                >
                    <div className="flex flex-col lg:flex-row min-h-[700px]">
                        {/* Left Panel - Branding */}
                        <div className="lg:w-2/5 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-12 flex flex-col justify-center relative overflow-hidden">
                            {/* Background Pattern */}
                            <div className="absolute inset-0 opacity-10">
                                <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full"></div>
                                <div className="absolute bottom-20 right-10 w-16 h-16 border-2 border-white rounded-full"></div>
                                <div className="absolute top-1/2 left-1/4 w-12 h-12 border-2 border-white rounded-full"></div>
                                <div className="absolute top-1/3 right-1/4 w-8 h-8 border-2 border-white rounded-full"></div>
                            </div>
                            
                     <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="relative z-10"
                            >
                                <div className="mb-8">
                                    <h1 className="text-5xl font-bold text-white mb-4 leading-tight">
                                        Join Our Network
                                    </h1>
                                    <p className="text-blue-100 text-lg leading-relaxed">
                                        Become part of our thriving academic community. Connect, learn, and grow with peers and mentors.
                                    </p>
                                </div>
                                
                                <div className="space-y-4">
                                    <div className="flex items-center text-blue-100">
                                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                                            <FaUserGraduate className="text-white text-sm" />
                                        </div>
                                        <span>Access exclusive resources and opportunities</span>
                                    </div>
                                    <div className="flex items-center text-blue-100">
                                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                                            <FaUserTie className="text-white text-sm" />
                                        </div>
                                        <span>Connect with industry professionals</span>
                                    </div>
                                    <div className="flex items-center text-blue-100">
                                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                                            <FaEnvelope className="text-white text-sm" />
                                        </div>
                                        <span>Stay updated with latest opportunities</span>
                                    </div>
                                </div>
                    </motion.div>
                </div>

                        {/* Right Panel - Signup Form */}
                        <div className="lg:w-3/5 p-12 flex flex-col justify-center">
                            <motion.div
                                initial={{ x: 50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                            >
                                <div className="mb-8">
                                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
                                    <p className="text-gray-600">Join our community and start your journey</p>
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

                                {/* Signup Form */}
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Full Name */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Full Name
                                            </label>
                                            <div className="relative">
                                                <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                <input 
                                                    type="text" 
                                                    name="fullName"
                                                    value={formData.fullName}
                                                    onChange={handleInputChange}
                                                    placeholder="Enter your full name"
                                                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                    required
                                                    disabled={loading}
                                                />
                                            </div>
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email Address
                                            </label>
                                            <div className="relative">
                                                <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                <input 
                                                    type="email" 
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    placeholder="Enter your email"
                                                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                    required
                                                    disabled={loading}
                                                />
                                            </div>
                                        </div>

                                        {/* Phone */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Phone Number
                                            </label>
                                            <div className="relative">
                                                <FaPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                <input 
                                                    type="tel" 
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleInputChange}
                                                    placeholder="Enter your phone number"
                                                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                    required
                                                    disabled={loading}
                                                />
                                            </div>
                                        </div>

                                        {/* PRN */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                PRN Number
                                            </label>
                                            <div className="relative">
                                                <FaIdCard className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                <input 
                                                    type="text" 
                                                    name="prn"
                                                    value={formData.prn}
                                                    onChange={handleInputChange}
                                                    placeholder="Enter your PRN"
                                                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                    required
                                                    disabled={loading}
                                                />
                                            </div>
                                        </div>

                                        {/* Degree */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Degree
                                            </label>
                                            <div className="relative">
                                                <FaGraduationCap className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                <input 
                                                    type="text" 
                                                    name="degree"
                                                    value={formData.degree}
                                                    onChange={handleInputChange}
                                                    placeholder="e.g., B.Tech, M.Tech"
                                                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                    required
                                                    disabled={loading}
                                                />
                                            </div>
                                        </div>

                                        {/* Branch */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Branch
                                            </label>
                                            <div className="relative">
                                                <FaGraduationCap className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                <input 
                                                    type="text" 
                                                    name="branch"
                                                    value={formData.branch}
                                                    onChange={handleInputChange}
                                                    placeholder="e.g., Computer Science"
                                                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                    required
                                                    disabled={loading}
                                                />
                                            </div>
                                        </div>

                                        {/* Student-specific: Year */}
                                        {role === 'student' && (
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Current Year
                                                </label>
                                                <div className="relative">
                                                    <FaCalendarAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                    <input 
                                                        type="number" 
                                                        name="year"
                                                        value={formData.year}
                                                        onChange={handleInputChange}
                                                        placeholder="1-4"
                                                        min="1" max="4"
                                                        className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                        required
                                                        disabled={loading}
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {/* Alumni-specific: Company Name */}
                                        {role === 'alumni' && (
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Company Name
                                                </label>
                                                <div className="relative">
                                                    <FaBuilding className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                    <input 
                                                        type="text" 
                                                        name="companyName"
                                                        value={formData.companyName}
                                                        onChange={handleInputChange}
                                                        placeholder="Enter company name"
                                                        className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                        required
                                                        disabled={loading}
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {/* Alumni-specific: Designation */}
                                        {role === 'alumni' && (
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Designation/Role
                                                </label>
                                                <div className="relative">
                                                    <FaBriefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                    <input 
                                                        type="text" 
                                                        name="designation"
                                                        value={formData.designation}
                                                        onChange={handleInputChange}
                                                        placeholder="e.g., Software Engineer"
                                                        className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                        required
                                                        disabled={loading}
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {/* Alumni-specific: Passout Year */}
                                        {role === 'alumni' && (
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Passout Year
                                                </label>
                        <div className="relative">
                                                    <FaCalendarAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                    <input 
                                                        type="number" 
                                                        name="passoutYear"
                                                        value={formData.passoutYear}
                                                        onChange={handleInputChange}
                                                        placeholder="e.g., 2023"
                                                        min="2000" max="2030"
                                                        className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                        required
                                                        disabled={loading}
                                                    />
                                                </div>
                                            </div>
                                        )}
                        </div>

                                    {/* Password Fields */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                                                    placeholder="Create a password"
                                                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                    required
                                                    disabled={loading}
                                                />
                                            </div>
                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Confirm Password
                                            </label>
                        <div className="relative">
                                                <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                <input 
                                                    type="password" 
                                                    name="confirmPassword"
                                                    value={formData.confirmPassword}
                                                    onChange={handleInputChange}
                                                    placeholder="Confirm your password"
                                                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                    required
                                                    disabled={loading}
                                                />
                                            </div>
                                        </div>
                        </div>

                                    {/* Terms and Submit */}
                                    <div className="space-y-6">
                                        <label className="flex items-start">
                                            <input type="checkbox" className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500" required disabled={loading} />
                                            <span className="ml-3 text-sm text-gray-600">
                                                I agree to the{' '}
                                                <Link to="/terms" className="text-blue-600 hover:text-blue-700 font-medium">
                                                    Terms of Service
                                                </Link>{' '}
                                                and{' '}
                                                <Link to="/privacy" className="text-blue-600 hover:text-blue-700 font-medium">
                                                    Privacy Policy
                                                </Link>
                                            </span>
                                        </label>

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
                                            {loading ? 'Creating Account...' : 'Create Account'}
                        </motion.button>
                                    </div>
                    </form>

                                <div className="mt-8 text-center">
                                    <p className="text-gray-600">
                                        Already have an account?{' '}
                                        <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold">
                                            Sign in here
                                        </Link>
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                </div>
            </motion.div>
            </div>
        </div>
    );
};

export default SignupPage;
