import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    FaUsers, FaUserGraduate, FaUserTie, FaChartLine, 
    FaCog, FaSignOutAlt, FaSearch, FaFilter, FaEdit, 
    FaTrash, FaEye, FaPlus, FaBell, FaShieldAlt,
    FaCalendarAlt, FaEnvelope, FaPhone, FaMapMarkerAlt,
    FaBriefcase, FaNewspaper, FaCalendarCheck, FaBuilding,
    FaMoneyBillWave, FaClock, FaExternalLinkAlt
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminDashboard = () => {
    const [adminUser, setAdminUser] = useState(null);
    const [stats, setStats] = useState({
        totalUsers: 0,
        students: 0,
        alumni: 0,
        activeUsers: 0,
        totalJobs: 0,
        totalEvents: 0,
        totalNews: 0
    });
    const [users, setUsers] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [events, setEvents] = useState([]);
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('all');
    const [selectedUser, setSelectedUser] = useState(null);
    const [showUserModal, setShowUserModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editLoading, setEditLoading] = useState(false);
    const [backendStatus, setBackendStatus] = useState('checking');
    const [showAddUserModal, setShowAddUserModal] = useState(false);
    const [addUserLoading, setAddUserLoading] = useState(false);
    
    // New modals for jobs, events, and news
    const [showAddJobModal, setShowAddJobModal] = useState(false);
    const [showAddEventModal, setShowAddEventModal] = useState(false);
    const [showAddNewsModal, setShowAddNewsModal] = useState(false);
    const [showEditJobModal, setShowEditJobModal] = useState(false);
    const [showEditEventModal, setShowEditEventModal] = useState(false);
    const [showEditNewsModal, setShowEditNewsModal] = useState(false);
    
    // New state for editing items
    const [editingJob, setEditingJob] = useState(null);
    const [editingEvent, setEditingEvent] = useState(null);
    const [editingNews, setEditingNews] = useState(null);
    
    // New form states
    const [newJob, setNewJob] = useState({
        title: '',
        company: '',
        location: '',
        type: 'full-time',
        salary: '',
        description: '',
        requirements: '',
        deadline: '',
        applicationLink: '',
        isActive: true
    });
    
    const [newEvent, setNewEvent] = useState({
        title: '',
        description: '',
        date: '',
        time: '',
        location: '',
        organizer: '',
        maxAttendees: '',
        isActive: true
    });
    
    const [newNews, setNewNews] = useState({
        title: '',
        content: '',
        category: 'general',
        author: '',
        publishDate: '',
        isPublished: true
    });
    
    // Tab state for navigation
    const [activeTab, setActiveTab] = useState('dashboard');
    
    const [newUser, setNewUser] = useState({
        fullName: '',
        email: '',
        phone: '',
        prn: '',
        degree: '',
        branch: '',
        role: 'student',
        password: '',
        confirmPassword: '',
        year: 1,
        companyName: '',
        designation: '',
        passoutYear: new Date().getFullYear()
    });
    const navigate = useNavigate();

    useEffect(() => {
        const adminData = localStorage.getItem('adminUser');
        if (!adminData) {
            navigate('/admin-login');
            return;
        }
        setAdminUser(JSON.parse(adminData));
        fetchDashboardData();
    }, [navigate]);

    const fetchDashboardData = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            console.log('Admin token:', token);
            
            // Load data from localStorage first (fallback data)
            const localJobs = JSON.parse(localStorage.getItem('localJobs') || '[]');
            const localEvents = JSON.parse(localStorage.getItem('localEvents') || '[]');
            const localNews = JSON.parse(localStorage.getItem('localNews') || '[]');
            
            // Try to fetch from backend if token exists
            if (token) {
                try {
                    console.log('Attempting to fetch data from backend...');
                    
                    // Fetch all data from backend
                    const [statsResponse, usersResponse, jobsResponse, eventsResponse, newsResponse] = await Promise.allSettled([
                        axios.get('http://localhost:8080/api/admin/dashboard/stats', {
                            headers: { Authorization: `Bearer ${token}` },
                            timeout: 10000
                        }),
                        axios.get('http://localhost:8080/api/admin/users', {
                            headers: { Authorization: `Bearer ${token}` },
                            timeout: 10000
                        }),
                        axios.get('http://localhost:8080/api/admin/jobs', {
                            headers: { Authorization: `Bearer ${token}` },
                            timeout: 10000
                        }),
                        axios.get('http://localhost:8080/api/admin/events', {
                            headers: { Authorization: `Bearer ${token}` },
                            timeout: 10000
                        }),
                        axios.get('http://localhost:8080/api/admin/news', {
                            headers: { Authorization: `Bearer ${token}` },
                            timeout: 10000
                        })
                    ]);

                    // Process successful responses
                    let backendStats = null;
                    let backendUsers = [];
                    let backendJobs = [];
                    let backendEvents = [];
                    let backendNews = [];

                    if (statsResponse.status === 'fulfilled') {
                        backendStats = statsResponse.value.data;
                        console.log('Backend stats loaded:', backendStats);
                    }
                    
                    if (usersResponse.status === 'fulfilled') {
                        backendUsers = usersResponse.value.data;
                        console.log('Backend users loaded:', backendUsers.length);
                    }
                    
                    if (jobsResponse.status === 'fulfilled') {
                        backendJobs = jobsResponse.value.data;
                        console.log('Backend jobs loaded:', backendJobs.length);
                    }
                    
                    if (eventsResponse.status === 'fulfilled') {
                        backendEvents = eventsResponse.value.data;
                        console.log('Backend events loaded:', backendEvents.length);
                    }
                    
                    if (newsResponse.status === 'fulfilled') {
                        backendNews = newsResponse.value.data;
                        console.log('Backend news loaded:', backendNews.length);
                    }

                    // Merge backend data with local data
                    const mergedJobs = [...backendJobs, ...localJobs];
                    const mergedEvents = [...backendEvents, ...localEvents];
                    const mergedNews = [...backendNews, ...localNews];

                    // Set stats (use backend if available, otherwise calculate from merged data)
                    if (backendStats) {
                        setStats(backendStats);
                    } else {
                        const calculatedStats = {
                            totalUsers: backendUsers.length || 0,
                            students: backendUsers.filter(u => u.role === 'student').length || 0,
                            alumni: backendUsers.filter(u => u.role === 'alumni').length || 0,
                            activeUsers: backendUsers.filter(u => u.isActive).length || 0,
                            totalJobs: mergedJobs.length,
                            totalEvents: mergedEvents.length,
                            totalNews: mergedNews.length
                        };
                        setStats(calculatedStats);
                    }

                    setUsers(backendUsers.length > 0 ? backendUsers : generateDummyUsers());
                    setJobs(mergedJobs.length > 0 ? mergedJobs : generateDummyJobs());
                    setEvents(mergedEvents.length > 0 ? mergedEvents : generateDummyEvents());
                    setNews(mergedNews.length > 0 ? mergedNews : generateDummyNews());
                    
                    setBackendStatus('connected');
                    console.log('Successfully loaded data from backend and merged with local data');
                    
                } catch (apiError) {
                    console.error('Backend API Error:', apiError);
                    setBackendStatus('disconnected');
                    
                    // Use local data or fallback to dummy data
                    const fallbackStats = {
                        totalUsers: 1250,
                        students: 850,
                        alumni: 400,
                        activeUsers: 980,
                        totalJobs: localJobs.length || 45,
                        totalEvents: localEvents.length || 12,
                        totalNews: localNews.length || 28
                    };
                    
                    setStats(fallbackStats);
                    setUsers(generateDummyUsers());
                    setJobs(localJobs.length > 0 ? localJobs : generateDummyJobs());
                    setEvents(localEvents.length > 0 ? localEvents : generateDummyEvents());
                    setNews(localNews.length > 0 ? localNews : generateDummyNews());
                }
            } else {
                // No token, use local data or dummy data
                console.log('No admin token found, using local/dummy data');
                setBackendStatus('disconnected');
                
                const fallbackStats = {
                    totalUsers: 1250,
                    students: 850,
                    alumni: 400,
                    activeUsers: 980,
                    totalJobs: localJobs.length || 45,
                    totalEvents: localEvents.length || 12,
                    totalNews: localNews.length || 28
                };
                
                setStats(fallbackStats);
                setUsers(generateDummyUsers());
                setJobs(localJobs.length > 0 ? localJobs : generateDummyJobs());
                setEvents(localEvents.length > 0 ? localEvents : generateDummyEvents());
                setNews(localNews.length > 0 ? localNews : generateDummyNews());
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            setBackendStatus('disconnected');
            
            // Final fallback to dummy data
            const dummyStats = {
                totalUsers: 1250,
                students: 850,
                alumni: 400,
                activeUsers: 980,
                totalJobs: 45,
                totalEvents: 12,
                totalNews: 28
            };
            
            setStats(dummyStats);
            setUsers(generateDummyUsers());
            setJobs(generateDummyJobs());
            setEvents(generateDummyEvents());
            setNews(generateDummyNews());
        } finally {
            setLoading(false);
        }
    };

    // Generate dummy data functions
    const generateDummyJobs = () => {
        return [
            {
                id: 1,
                title: 'Software Engineer Intern',
                company: 'Google',
                location: 'Pune, Maharashtra',
                type: 'internship',
                salary: 'Rs, 25000/month',
                description: 'Join our team to build innovative software solutions.',
                requirements: 'Computer Science major, Python/Java knowledge',
                deadline: '2024-12-31',
                applicationLink: 'https://careers.google.com',
                isActive: true,
                createdAt: '2024-01-15'
            },
            {
                id: 2,
                title: 'Data Analyst',
                company: 'Microsoft',
                location: 'Pune, Maharashtra',
                type: 'full-time',
                salary: 'Rs, 25000/month',
                description: 'Analyze data to drive business decisions.',
                requirements: 'Statistics background, SQL, Python',
                deadline: '2024-11-30',
                applicationLink: 'https://careers.microsoft.com',
                isActive: true,
                createdAt: '2024-01-10'
            },
            {
                id: 3,
                title: 'Product Manager',
                company: 'Apple',
                location: 'Pune, Maharashtra',
                type: 'full-time',
                salary: 'Rs, 25000/month',
                description: 'Lead product development and strategy.',
                requirements: 'Business degree, 3+ years experience',
                deadline: '2024-10-31',
                applicationLink: 'https://careers.apple.com',
                isActive: true,
                createdAt: '2024-01-05'
            }
        ];
    };

    const generateDummyUsers = () => {
        return [
            {
                uid: '1',
                fullName: 'Akash Patil',
                email: 'akashpatil@gmail.com',
                phone: '+91 9096332327',
                prn: '2020CS001',
                degree: 'B.Tech',
                branch: 'Computer Science',
                role: 'student',
                isActive: true,
                createdAt: '2024-01-15'
            },
            {
                uid: '2',
                fullName: 'Tanvi Kodoli',
                email: 'tanvikodoli@gmail.com',
                phone: '+91 9096332328',
                prn: '2019CS002',
                degree: 'B.Tech',
                branch: 'Computer Science',
                role: 'alumni',
                isActive: true,
                createdAt: '2024-01-10'
            },
            {
                uid: '3',
                fullName: 'Rohit Patil',
                email: 'rohitpatil@gmail.com',
                phone: '+91 9096332329',
                prn: '2021CS003',
                degree: 'B.Tech',
                branch: 'Computer Science',
                role: 'student',
                isActive: true,
                createdAt: '2024-01-05'
            }
        ];
    };

    const generateDummyEvents = () => {
        return [
            {
                id: 1,
                title: 'Alumni Networking Event',
                description: 'Connect with successful alumni and industry professionals.',
                date: '2024-02-15',
                time: '18:00',
                location: 'Main Campus Auditorium',
                organizer: 'Alumni Relations Office',
                maxAttendees: 200,
                isActive: true,
                createdAt: '2024-01-10'
            },
            {
                id: 2,
                title: 'Tech Career Fair',
                description: 'Meet top tech companies and explore career opportunities.',
                date: '2024-03-01',
                time: '10:00',
                location: 'Engineering Building',
                organizer: 'Career Services',
                maxAttendees: 500,
                isActive: true,
                createdAt: '2024-01-15'
            },
            {
                id: 3,
                title: 'Startup Pitch Competition',
                description: 'Watch student startups pitch their innovative ideas.',
                date: '2024-02-28',
                time: '14:00',
                location: 'Business School',
                organizer: 'Entrepreneurship Club',
                maxAttendees: 150,
                isActive: true,
                createdAt: '2024-01-20'
            }
        ];
    };

    const generateDummyNews = () => {
        return [
            {
                id: 1,
                title: 'University Ranks #1 in Engineering',
                content: 'Our university has been ranked #1 in engineering programs nationwide.',
                category: 'academic',
                author: 'University Communications',
                publishDate: '2024-01-20',
                isPublished: true,
                createdAt: '2024-01-20'
            },
            {
                id: 2,
                title: 'New Research Grant Awarded',
                content: 'Faculty receives $2M grant for renewable energy research.',
                category: 'research',
                author: 'Research Office',
                publishDate: '2024-01-18',
                isPublished: true,
                createdAt: '2024-01-18'
            },
            {
                id: 3,
                title: 'Campus Infrastructure Updates',
                content: 'New state-of-the-art laboratories opening this semester.',
                category: 'campus',
                author: 'Facilities Management',
                publishDate: '2024-01-15',
                isPublished: true,
                createdAt: '2024-01-15'
            }
        ];
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        navigate('/admin-login');
    };

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            user.prn?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = filterRole === 'all' || user.role === filterRole;
        return matchesSearch && matchesRole;
    });

    const filteredJobs = jobs.filter(job => 
        job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredEvents = events.filter(event => 
        event.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.organizer?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredNews = news.filter(newsItem => 
        newsItem.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        newsItem.category?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleUserAction = async (userId, action) => {
        try {
            const token = localStorage.getItem('adminToken');
            
            // Check if using dummy admin token
            if (token === 'dummy-admin-token-12345') {
                if (action === 'edit') {
                    // Handle edit - open edit modal
                    const user = users.find(u => u.uid === userId);
                    if (user) {
                        setEditingUser({ ...user });
                        setShowEditModal(true);
                    }
                    return;
                } else if (action === 'delete') {
                    // Use real API for delete operation
                    try {
                        await axios.delete(`http://localhost:8080/api/admin/users/${userId}`, {
                            headers: { Authorization: `Bearer dummy-admin-token-12345` }
                        });
                        // Refresh data after successful delete
                        fetchDashboardData();
                    } catch (apiError) {
                        console.error('Delete API Error:', apiError);
                        // Fallback to local state update if API fails
                        setTimeout(() => {
                            setUsers(prevUsers => prevUsers.filter(user => user.uid !== userId));
                            // Update stats
                            setStats(prevStats => ({
                                ...prevStats,
                                totalUsers: prevStats.totalUsers - 1,
                                students: prevStats.students - (users.find(u => u.uid === userId)?.role === 'student' ? 1 : 0),
                                alumni: prevStats.alumni - (users.find(u => u.uid === userId)?.role === 'alumni' ? 1 : 0),
                                activeUsers: prevStats.activeUsers - (users.find(u => u.uid === userId)?.status === 'active' ? 1 : 0)
                            }));
                        }, 500);
                    }
                    return;
                }
            }
            
            // Real API calls for actual admin token (for future use)
            if (action === 'activate' || action === 'deactivate') {
                await axios.post(`http://localhost:8080/api/admin/users/${userId}/${action}`, {}, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else if (action === 'delete') {
                await axios.delete(`http://localhost:8080/api/admin/users/${userId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }
            
            // Refresh data after action
            fetchDashboardData();
        } catch (error) {
            console.error(`Error ${action} user:`, error);
        }
    };

    const editUser = async (updatedUser) => {
        try {
            setEditLoading(true);
            const token = localStorage.getItem('adminToken');
            
            // Check if using dummy admin token
            if (token === 'dummy-admin-token-12345') {
                // Use real API for update operation
                try {
                    await axios.put(`http://localhost:8080/api/admin/users/${updatedUser.uid}`, updatedUser, {
                        headers: { Authorization: `Bearer dummy-admin-token-12345` }
                    });
                    
                    setShowEditModal(false);
                    setEditingUser(null);
                    // Refresh data after successful update
                    fetchDashboardData();
                } catch (apiError) {
                    console.error('Update API Error:', apiError);
                    // Fallback to local state update if API fails
                    setTimeout(() => {
                        // Update local state for dummy operations
                        setUsers(prevUsers => 
                            prevUsers.map(user => 
                                user.uid === updatedUser.uid ? updatedUser : user
                            )
                        );
                        setShowEditModal(false);
                        setEditingUser(null);
                        setEditLoading(false);
                    }, 1000);
                }
                return;
            }
            
            // Real API call for actual admin token (for future use)
            await axios.put(`http://localhost:8080/api/admin/users/${updatedUser.uid}`, updatedUser, {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            setShowEditModal(false);
            setEditingUser(null);
            fetchDashboardData(); // Refresh data
        } catch (error) {
            console.error('Error updating user:', error);
        } finally {
            setEditLoading(false);
        }
    };

    const viewUserDetails = (user) => {
        setSelectedUser(user);
        setShowUserModal(true);
    };

    const handleAddUser = async (e) => {
        e.preventDefault();
        
        if (newUser.password !== newUser.confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        
        if (newUser.password.length < 6) {
            alert('Password must be at least 6 characters long!');
            return;
        }
        
        setAddUserLoading(true);
        
        try {
            const token = localStorage.getItem('adminToken');
            const userData = {
                fullName: newUser.fullName,
                email: newUser.email,
                phone: newUser.phone,
                prn: newUser.prn,
                degree: newUser.degree,
                branch: newUser.branch,
                role: newUser.role,
                password: newUser.password,
                year: newUser.year,
                companyName: newUser.companyName,
                designation: newUser.designation,
                passoutYear: newUser.passoutYear
            };
            
            if (token === 'dummy-admin-token-12345') {
                try {
                    const response = await axios.post('http://localhost:8080/api/admin/users', userData, {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    
                    console.log('User created successfully:', response.data);
                    setUsers([...users, response.data]);
                    setStats(prev => ({
                        ...prev,
                        totalUsers: prev.totalUsers + 1,
                        [response.data.role === 'student' ? 'students' : 'alumni']: prev[response.data.role === 'student' ? 'students' : 'alumni'] + 1
                    }));
                } catch (apiError) {
                    console.error('API Error creating user:', apiError);
                    // Fallback to dummy user creation
                    const dummyUser = {
                        uid: Date.now().toString(),
                        ...userData,
                        status: 'active',
                        createdAt: new Date().toISOString()
                    };
                    setUsers([...users, dummyUser]);
                    setStats(prev => ({
                        ...prev,
                        totalUsers: prev.totalUsers + 1,
                        [dummyUser.role === 'student' ? 'students' : 'alumni']: prev[dummyUser.role === 'student' ? 'students' : 'alumni'] + 1
                    }));
                }
            } else {
                // Fallback to dummy user creation
                const dummyUser = {
                    uid: Date.now().toString(),
                    ...userData,
                    status: 'active',
                    createdAt: new Date().toISOString()
                };
                setUsers([...users, dummyUser]);
                setStats(prev => ({
                    ...prev,
                    totalUsers: prev.totalUsers + 1,
                    [dummyUser.role === 'student' ? 'students' : 'alumni']: prev[dummyUser.role === 'student' ? 'students' : 'alumni'] + 1
                }));
            }
            
            setShowAddUserModal(false);
            resetNewUserForm();
            alert('User created successfully!');
        } catch (error) {
            console.error('Error creating user:', error);
            alert('Error creating user. Please try again.');
        } finally {
            setAddUserLoading(false);
        }
    };

    // Job CRUD operations
    const handleAddJob = async (e) => {
        e.preventDefault();
        setAddUserLoading(true);
        
        try {
            // Validate required fields
            if (!newJob.title || !newJob.company || !newJob.location || !newJob.description) {
                alert('Please fill in all required fields: Title, Company, Location, and Description');
                setAddUserLoading(false);
                return;
            }

            const token = localStorage.getItem('adminToken');
            const jobData = { 
                ...newJob,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            // Try to save to backend first
            if (token) {
                try {
                    const response = await axios.post('http://localhost:8080/api/admin/jobs', jobData, {
                        headers: { 
                            'Authorization': `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        },
                        timeout: 10000 // 10 second timeout
                    });
                    
                    if (response.data && response.data.id) {
                        console.log('Job created successfully in backend:', response.data);
                        setJobs([...jobs, response.data]);
                        setStats(prev => ({ ...prev, totalJobs: prev.totalJobs + 1 }));
                        setShowAddJobModal(false);
                        resetNewJobForm();
                        alert('Job created successfully and saved to database!');
                        setAddUserLoading(false);
                        return;
                    }
                } catch (apiError) {
                    console.error('Backend API Error creating job:', apiError);
                    console.log('Falling back to local storage...');
                }
            }
            
            // Fallback to local storage if backend fails or no token
            const dummyJob = {
                id: `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                ...jobData,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            // Save to localStorage as fallback
            const existingJobs = JSON.parse(localStorage.getItem('localJobs') || '[]');
            existingJobs.push(dummyJob);
            localStorage.setItem('localJobs', JSON.stringify(existingJobs));
            
            setJobs([...jobs, dummyJob]);
            setStats(prev => ({ ...prev, totalJobs: prev.totalJobs + 1 }));
            setShowAddJobModal(false);
            resetNewJobForm();
            alert('Job created successfully! (Saved locally - backend connection failed)');
            
        } catch (error) {
            console.error('Error creating job:', error);
            alert('Error creating job. Please try again.');
        } finally {
            setAddUserLoading(false);
        }
    };

    const handleEditJob = async (updatedJob) => {
        setEditLoading(true);
        
        try {
            const token = localStorage.getItem('adminToken');
            updatedJob.updatedAt = new Date().toISOString();
            
            // Try to update in backend first
            if (token) {
                try {
                    const response = await axios.put(`http://localhost:8080/api/admin/jobs/${updatedJob.id}`, updatedJob, {
                        headers: { 
                            Authorization: `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        },
                        timeout: 10000
                    });
                    
                    console.log('Job updated successfully in backend:', response.data);
                    setJobs(jobs.map(job => job.id === updatedJob.id ? response.data : job));
                    setShowEditJobModal(false);
                    setEditingJob(null);
                    alert('Job updated successfully and saved to database!');
                    setEditLoading(false);
                    return;
                } catch (apiError) {
                    console.error('Backend API Error updating job:', apiError);
                    console.log('Falling back to local update...');
                }
            }
            
            // Fallback to local update
            const existingJobs = JSON.parse(localStorage.getItem('localJobs') || '[]');
            const updatedLocalJobs = existingJobs.map(job => 
                job.id === updatedJob.id ? updatedJob : job
            );
            localStorage.setItem('localJobs', JSON.stringify(updatedLocalJobs));
            
            setJobs(jobs.map(job => job.id === updatedJob.id ? updatedJob : job));
            setShowEditJobModal(false);
            setEditingJob(null);
            alert('Job updated successfully! (Saved locally - backend connection failed)');
            
        } catch (error) {
            console.error('Error updating job:', error);
            alert('Error updating job. Please try again.');
        } finally {
            setEditLoading(false);
        }
    };

    const handleDeleteJob = async (jobId) => {
        if (!window.confirm('Are you sure you want to delete this job?')) return;
        
        try {
            const token = localStorage.getItem('adminToken');
            
            // Try to delete from backend first
            if (token) {
                try {
                    await axios.delete(`http://localhost:8080/api/admin/jobs/${jobId}`, {
                        headers: { Authorization: `Bearer ${token}` },
                        timeout: 10000
                    });
                    console.log('Job deleted successfully from backend');
                } catch (apiError) {
                    console.error('Backend API Error deleting job:', apiError);
                    console.log('Falling back to local deletion...');
                }
            }
            
            // Remove from localStorage if it's a local job
            const existingJobs = JSON.parse(localStorage.getItem('localJobs') || '[]');
            const updatedLocalJobs = existingJobs.filter(job => job.id !== jobId);
            localStorage.setItem('localJobs', JSON.stringify(updatedLocalJobs));
            
            // Update state
            setJobs(jobs.filter(job => job.id !== jobId));
            setStats(prev => ({ ...prev, totalJobs: prev.totalJobs - 1 }));
            alert('Job deleted successfully!');
            
        } catch (error) {
            console.error('Error deleting job:', error);
            alert('Error deleting job. Please try again.');
        }
    };

    // Event CRUD operations
    const handleAddEvent = async (e) => {
        e.preventDefault();
        setAddUserLoading(true);
        
        try {
            // Validate required fields
            if (!newEvent.title || !newEvent.description || !newEvent.date || !newEvent.location) {
                alert('Please fill in all required fields: Title, Description, Date, and Location');
                setAddUserLoading(false);
                return;
            }

            const token = localStorage.getItem('adminToken');
            const eventData = { 
                ...newEvent,
                maxAttendees: parseInt(newEvent.maxAttendees) || 0,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            // Try to save to backend first
            if (token) {
                try {
                    const response = await axios.post('http://localhost:8080/api/admin/events', eventData, {
                        headers: { 
                            'Authorization': `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        },
                        timeout: 10000 // 10 second timeout
                    });
                    
                    if (response.data && response.data.id) {
                        console.log('Event created successfully in backend:', response.data);
                        setEvents([...events, response.data]);
                        setStats(prev => ({ ...prev, totalEvents: prev.totalEvents + 1 }));
                        setShowAddEventModal(false);
                        resetNewEventForm();
                        alert('Event created successfully and saved to database!');
                        setAddUserLoading(false);
                        return;
                    }
                } catch (apiError) {
                    console.error('Backend API Error creating event:', apiError);
                    console.log('Falling back to local storage...');
                }
            }
            
            // Fallback to local storage if backend fails or no token
            const dummyEvent = {
                id: `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                ...eventData,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            // Save to localStorage as fallback
            const existingEvents = JSON.parse(localStorage.getItem('localEvents') || '[]');
            existingEvents.push(dummyEvent);
            localStorage.setItem('localEvents', JSON.stringify(existingEvents));
            
            setEvents([...events, dummyEvent]);
            setStats(prev => ({ ...prev, totalEvents: prev.totalEvents + 1 }));
            setShowAddEventModal(false);
            resetNewEventForm();
            alert('Event created successfully! (Saved locally - backend connection failed)');
            
        } catch (error) {
            console.error('Error creating event:', error);
            alert('Error creating event. Please try again.');
        } finally {
            setAddUserLoading(false);
        }
    };

    const handleEditEvent = async (updatedEvent) => {
        setEditLoading(true);
        
        try {
            const token = localStorage.getItem('adminToken');
            updatedEvent.updatedAt = new Date().toISOString();
            
            // Try to update in backend first
            if (token) {
                try {
                    const response = await axios.put(`http://localhost:8080/api/admin/events/${updatedEvent.id}`, updatedEvent, {
                        headers: { 
                            Authorization: `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        },
                        timeout: 10000
                    });
                    
                    console.log('Event updated successfully in backend:', response.data);
                    setEvents(events.map(event => event.id === updatedEvent.id ? response.data : event));
                    setShowEditEventModal(false);
                    setEditingEvent(null);
                    alert('Event updated successfully and saved to database!');
                    setEditLoading(false);
                    return;
                } catch (apiError) {
                    console.error('Backend API Error updating event:', apiError);
                    console.log('Falling back to local update...');
                }
            }
            
            // Fallback to local update
            const existingEvents = JSON.parse(localStorage.getItem('localEvents') || '[]');
            const updatedLocalEvents = existingEvents.map(event => 
                event.id === updatedEvent.id ? updatedEvent : event
            );
            localStorage.setItem('localEvents', JSON.stringify(updatedLocalEvents));
            
            setEvents(events.map(event => event.id === updatedEvent.id ? updatedEvent : event));
            setShowEditEventModal(false);
            setEditingEvent(null);
            alert('Event updated successfully! (Saved locally - backend connection failed)');
            
        } catch (error) {
            console.error('Error updating event:', error);
            alert('Error updating event. Please try again.');
        } finally {
            setEditLoading(false);
        }
    };

    const handleDeleteEvent = async (eventId) => {
        if (!window.confirm('Are you sure you want to delete this event?')) return;
        
        try {
            const token = localStorage.getItem('adminToken');
            
            // Try to delete from backend first
            if (token) {
                try {
                    await axios.delete(`http://localhost:8080/api/admin/events/${eventId}`, {
                        headers: { Authorization: `Bearer ${token}` },
                        timeout: 10000
                    });
                    console.log('Event deleted successfully from backend');
                } catch (apiError) {
                    console.error('Backend API Error deleting event:', apiError);
                    console.log('Falling back to local deletion...');
                }
            }
            
            // Remove from localStorage if it's a local event
            const existingEvents = JSON.parse(localStorage.getItem('localEvents') || '[]');
            const updatedLocalEvents = existingEvents.filter(event => event.id !== eventId);
            localStorage.setItem('localEvents', JSON.stringify(updatedLocalEvents));
            
            // Update state
            setEvents(events.filter(event => event.id !== eventId));
            setStats(prev => ({ ...prev, totalEvents: prev.totalEvents - 1 }));
            alert('Event deleted successfully!');
            
        } catch (error) {
            console.error('Error deleting event:', error);
            alert('Error deleting event. Please try again.');
        }
    };

    // News CRUD operations
    const handleAddNews = async (e) => {
        e.preventDefault();
        setAddUserLoading(true);
        
        try {
            // Validate required fields
            if (!newNews.title || !newNews.content || !newNews.author) {
                alert('Please fill in all required fields: Title, Content, and Author');
                setAddUserLoading(false);
                return;
            }

            const token = localStorage.getItem('adminToken');
            const newsData = { 
                ...newNews,
                publishDate: newNews.publishDate || new Date().toISOString().split('T')[0],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            // Try to save to backend first
            if (token) {
                try {
                    const response = await axios.post('http://localhost:8080/api/admin/news', newsData, {
                        headers: { 
                            'Authorization': `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        },
                        timeout: 10000 // 10 second timeout
                    });
                    
                    if (response.data && response.data.id) {
                        console.log('News created successfully in backend:', response.data);
                        setNews([...news, response.data]);
                        setStats(prev => ({ ...prev, totalNews: prev.totalNews + 1 }));
                        setShowAddNewsModal(false);
                        resetNewNewsForm();
                        alert('News created successfully and saved to database!');
                        setAddUserLoading(false);
                        return;
                    }
                } catch (apiError) {
                    console.error('Backend API Error creating news:', apiError);
                    console.log('Falling back to local storage...');
                }
            }
            
            // Fallback to local storage if backend fails or no token
            const dummyNewsItem = {
                id: `news_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                ...newsData,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            // Save to localStorage as fallback
            const existingNews = JSON.parse(localStorage.getItem('localNews') || '[]');
            existingNews.push(dummyNewsItem);
            localStorage.setItem('localNews', JSON.stringify(existingNews));
            
            setNews([...news, dummyNewsItem]);
            setStats(prev => ({ ...prev, totalNews: prev.totalNews + 1 }));
            setShowAddNewsModal(false);
            resetNewNewsForm();
            alert('News created successfully! (Saved locally - backend connection failed)');
            
        } catch (error) {
            console.error('Error creating news:', error);
            alert('Error creating news. Please try again.');
        } finally {
            setAddUserLoading(false);
        }
    };

    const handleEditNews = async (updatedNews) => {
        setEditLoading(true);
        
        try {
            const token = localStorage.getItem('adminToken');
            updatedNews.updatedAt = new Date().toISOString();
            
            // Try to update in backend first
            if (token) {
                try {
                    const response = await axios.put(`http://localhost:8080/api/admin/news/${updatedNews.id}`, updatedNews, {
                        headers: { 
                            Authorization: `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        },
                        timeout: 10000
                    });
                    
                    console.log('News updated successfully in backend:', response.data);
                    setNews(news.map(newsItem => newsItem.id === updatedNews.id ? response.data : newsItem));
                    setShowEditNewsModal(false);
                    setEditingNews(null);
                    alert('News updated successfully and saved to database!');
                    setEditLoading(false);
                    return;
                } catch (apiError) {
                    console.error('Backend API Error updating news:', apiError);
                    console.log('Falling back to local update...');
                }
            }
            
            // Fallback to local update
            const existingNews = JSON.parse(localStorage.getItem('localNews') || '[]');
            const updatedLocalNews = existingNews.map(newsItem => 
                newsItem.id === updatedNews.id ? updatedNews : newsItem
            );
            localStorage.setItem('localNews', JSON.stringify(updatedLocalNews));
            
            setNews(news.map(newsItem => newsItem.id === updatedNews.id ? updatedNews : newsItem));
            setShowEditNewsModal(false);
            setEditingNews(null);
            alert('News updated successfully! (Saved locally - backend connection failed)');
            
        } catch (error) {
            console.error('Error updating news:', error);
            alert('Error updating news. Please try again.');
        } finally {
            setEditLoading(false);
        }
    };

    const handleDeleteNews = async (newsId) => {
        if (!window.confirm('Are you sure you want to delete this news item?')) return;
        
        try {
            const token = localStorage.getItem('adminToken');
            
            // Try to delete from backend first
            if (token) {
                try {
                    await axios.delete(`http://localhost:8080/api/admin/news/${newsId}`, {
                        headers: { Authorization: `Bearer ${token}` },
                        timeout: 10000
                    });
                    console.log('News deleted successfully from backend');
                } catch (apiError) {
                    console.error('Backend API Error deleting news:', apiError);
                    console.log('Falling back to local deletion...');
                }
            }
            
            // Remove from localStorage if it's a local news item
            const existingNews = JSON.parse(localStorage.getItem('localNews') || '[]');
            const updatedLocalNews = existingNews.filter(newsItem => newsItem.id !== newsId);
            localStorage.setItem('localNews', JSON.stringify(updatedLocalNews));
            
            // Update state
            setNews(news.filter(newsItem => newsItem.id !== newsId));
            setStats(prev => ({ ...prev, totalNews: prev.totalNews - 1 }));
            alert('News deleted successfully!');
            
        } catch (error) {
            console.error('Error deleting news:', error);
            alert('Error deleting news. Please try again.');
        }
    };

    const resetNewUserForm = () => {
        setNewUser({
            fullName: '',
            email: '',
            phone: '',
            prn: '',
            degree: '',
            branch: '',
            role: 'student',
            password: '',
            confirmPassword: '',
            year: 1,
            companyName: '',
            designation: '',
            passoutYear: new Date().getFullYear()
        });
    };

    const resetNewJobForm = () => {
        setNewJob({
            title: '',
            company: '',
            location: '',
            type: 'full-time',
            salary: '',
            description: '',
            requirements: '',
            deadline: '',
            applicationLink: '',
            isActive: true
        });
    };

    const resetNewEventForm = () => {
        setNewEvent({
            title: '',
            description: '',
            date: '',
            time: '',
            location: '',
            organizer: '',
            maxAttendees: '',
            isActive: true
        });
    };

    const resetNewNewsForm = () => {
        setNewNews({
            title: '',
            content: '',
            category: 'general',
            author: '',
            publishDate: '',
            isPublished: true
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading admin dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                                <FaShieldAlt className="text-purple-600 text-2xl" />
                                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2 text-gray-600">
                                <FaBell className="text-lg" />
                                <span className="text-sm">Welcome, {adminUser?.username || adminUser?.fullName}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className={`w-3 h-3 rounded-full ${
                                    backendStatus === 'connected' ? 'bg-green-500' : 
                                    backendStatus === 'disconnected' ? 'bg-red-500' : 'bg-yellow-500'
                                }`}></div>
                                <span className="text-sm text-gray-600">
                                    {backendStatus === 'connected' ? 'Firebase Connected' : 
                                     backendStatus === 'disconnected' ? 'Dummy Data' : 'Checking...'}
                                </span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                            >
                                <FaSignOutAlt />
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Backend Status Message */}
            {backendStatus === 'disconnected' && (
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-yellow-700">
                                <strong>Backend Not Connected:</strong> You are viewing dummy data. To see real Firebase data:
                            </p>
                            <div className="mt-2 text-sm text-yellow-700">
                                <ol className="list-decimal list-inside space-y-1">
                                    <li>Start the backend server: <code className="bg-yellow-100 px-1 rounded">cd backend && .\mvnw.cmd spring-boot:run</code></li>
                                    <li>Register some users through the signup page</li>
                                    <li>Refresh this page to see real data</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-white rounded-xl shadow-sm p-6 border border-gray-200"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Total Users</p>
                                <p className="text-3xl font-bold text-gray-900">{stats.totalUsers}</p>
                            </div>
                            <div className="bg-blue-100 p-3 rounded-lg">
                                <FaUsers className="text-blue-600 text-xl" />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="bg-white rounded-xl shadow-sm p-6 border border-gray-200"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Students</p>
                                <p className="text-3xl font-bold text-gray-900">{stats.students}</p>
                            </div>
                            <div className="bg-green-100 p-3 rounded-lg">
                                <FaUserGraduate className="text-green-600 text-xl" />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="bg-white rounded-xl shadow-sm p-6 border border-gray-200"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Alumni</p>
                                <p className="text-3xl font-bold text-gray-900">{stats.alumni}</p>
                            </div>
                            <div className="bg-purple-100 p-3 rounded-lg">
                                <FaUserTie className="text-purple-600 text-xl" />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="bg-white rounded-xl shadow-sm p-6 border border-gray-200"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Active Users</p>
                                <p className="text-3xl font-bold text-gray-900">{stats.activeUsers}</p>
                            </div>
                            <div className="bg-orange-100 p-3 rounded-lg">
                                <FaChartLine className="text-orange-600 text-xl" />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Additional Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-white rounded-xl shadow-sm p-6 border border-gray-200"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Active Jobs</p>
                                <p className="text-3xl font-bold text-gray-900">{stats.totalJobs}</p>
                            </div>
                            <div className="bg-indigo-100 p-3 rounded-lg">
                                <FaBriefcase className="text-indigo-600 text-xl" />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-white rounded-xl shadow-sm p-6 border border-gray-200"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Upcoming Events</p>
                                <p className="text-3xl font-bold text-gray-900">{stats.totalEvents}</p>
                            </div>
                            <div className="bg-pink-100 p-3 rounded-lg">
                                <FaCalendarCheck className="text-pink-600 text-xl" />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-white rounded-xl shadow-sm p-6 border border-gray-200"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Published News</p>
                                <p className="text-3xl font-bold text-gray-900">{stats.totalNews}</p>
                            </div>
                            <div className="bg-yellow-100 p-3 rounded-lg">
                                <FaNewspaper className="text-yellow-600 text-xl" />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Tab Navigation */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8"
                >
                    <div className="border-b border-gray-200">
                        <nav className="flex space-x-8 px-6" aria-label="Tabs">
                            <button
                                onClick={() => setActiveTab('dashboard')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                                    activeTab === 'dashboard'
                                        ? 'border-purple-500 text-purple-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                            >
                                Dashboard
                            </button>
                            <button
                                onClick={() => setActiveTab('users')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                                    activeTab === 'users'
                                        ? 'border-purple-500 text-purple-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                            >
                                Users
                            </button>
                            <button
                                onClick={() => setActiveTab('jobs')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                                    activeTab === 'jobs'
                                        ? 'border-purple-500 text-purple-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                            >
                                Jobs & Internships
                            </button>
                            <button
                                onClick={() => setActiveTab('events')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                                    activeTab === 'events'
                                        ? 'border-purple-500 text-purple-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                            >
                                Events
                            </button>
                            <button
                                onClick={() => setActiveTab('news')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                                    activeTab === 'news'
                                        ? 'border-purple-500 text-purple-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                            >
                                News
                            </button>
                        </nav>
                    </div>
                </motion.div>

                {/* Dashboard Content Section */}
                {activeTab === 'dashboard' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-white rounded-xl shadow-sm border border-gray-200"
                    >
                        <div className="p-6">
                            <div className="text-center">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to Admin Dashboard</h2>
                                <p className="text-gray-600 mb-6">
                                    Manage your alumni network, job postings, events, and news from one central location.
                                </p>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                                        <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-3">
                                            <FaUsers className="text-blue-600 text-xl" />
                                        </div>
                                        <h3 className="font-semibold text-blue-900">User Management</h3>
                                        <p className="text-sm text-blue-700 mt-1">Manage students and alumni accounts</p>
                                    </div>
                                    
                                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                                        <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-3">
                                            <FaBriefcase className="text-green-600 text-xl" />
                                        </div>
                                        <h3 className="font-semibold text-green-900">Jobs & Internships</h3>
                                        <p className="text-sm text-green-700 mt-1">Post and manage career opportunities</p>
                                    </div>
                                    
                                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                                        <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-3">
                                            <FaCalendarAlt className="text-purple-600 text-xl" />
                                        </div>
                                        <h3 className="font-semibold text-purple-900">Events</h3>
                                        <p className="text-sm text-purple-700 mt-1">Organize networking and alumni events</p>
                                    </div>
                                    
                                    <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                                        <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mb-3">
                                            <FaNewspaper className="text-orange-600 text-xl" />
                                        </div>
                                        <h3 className="font-semibold text-orange-900">News & Updates</h3>
                                        <p className="text-sm text-orange-700 mt-1">Share important announcements</p>
                                    </div>
                                </div>
                                
                                <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                                    <h3 className="font-semibold text-gray-900 mb-2">Quick Actions</h3>
                                    <div className="flex flex-wrap justify-center gap-3">
                                        <button 
                                            onClick={() => setActiveTab('users')}
                                            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm"
                                        >
                                            Manage Users
                                        </button>
                                        <button 
                                            onClick={() => setActiveTab('jobs')}
                                            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm"
                                        >
                                            Post Jobs
                                        </button>
                                        <button 
                                            onClick={() => setActiveTab('events')}
                                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                                        >
                                            Create Events
                                        </button>
                                        <button 
                                            onClick={() => setActiveTab('news')}
                                            className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors text-sm"
                                        >
                                            Publish News
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* User Management Section */}
                {activeTab === 'users' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-white rounded-xl shadow-sm border border-gray-200"
                    >
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                                <h2 className="text-xl font-semibold text-gray-900">User Management</h2>
                                <button 
                                    onClick={() => setShowAddUserModal(true)}
                                    className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
                                >
                                    <FaPlus />
                                    <span>Add User</span>
                                </button>
                            </div>
                        </div>

                        {/* Filters */}
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="flex-1">
                                    <div className="relative">
                                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="Search users..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        />
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <FaFilter className="text-gray-400" />
                                    <select
                                        value={filterRole}
                                        onChange={(e) => setFilterRole(e.target.value)}
                                        className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    >
                                        <option value="all">All Roles</option>
                                        <option value="student">Students</option>
                                        <option value="alumni">Alumni</option>
                                        <option value="admin">Admins</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Users Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Academic</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredUsers.map((user, index) => (
                                        <motion.tr
                                            key={user.uid}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.3, delay: index * 0.1 }}
                                            className="hover:bg-gray-50"
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-10 w-10">
                                                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-white font-semibold">
                                                            {user.fullName?.charAt(0) || 'U'}
                                                        </div>
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">{user.fullName}</div>
                                                        <div className="text-sm text-gray-500">ID: {user.uid}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{user.email}</div>
                                                <div className="text-sm text-gray-500">{user.phone}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{user.degree}</div>
                                                <div className="text-sm text-gray-500">{user.branch}</div>
                                                {user.prn && <div className="text-sm text-gray-500">PRN: {user.prn}</div>}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    user.role === 'admin' 
                                                        ? 'bg-red-100 text-red-800' 
                                                        : user.role === 'alumni'
                                                        ? 'bg-blue-100 text-blue-800'
                                                        : 'bg-green-100 text-green-800'
                                                }`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    user.isActive 
                                                        ? 'bg-green-100 text-green-800' 
                                                        : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {user.isActive ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex space-x-2">
                                                    <button
                                                        onClick={() => viewUserDetails(user)}
                                                        className="text-blue-600 hover:text-blue-900"
                                                        title="View Details"
                                                    >
                                                        <FaEye />
                                                    </button>
                                                    <button
                                                        onClick={() => handleUserAction(user.uid, 'edit')}
                                                        className="text-green-600 hover:text-green-900"
                                                        title="Edit User"
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button
                                                        onClick={() => handleUserAction(user.uid, 'delete')}
                                                        className="text-red-600 hover:text-red-900"
                                                        title="Delete User"
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}

                {/* Jobs Management Section */}
                {activeTab === 'jobs' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-white rounded-xl shadow-sm border border-gray-200"
                    >
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                                <h2 className="text-xl font-semibold text-gray-900">Jobs & Internships Management</h2>
                                <button 
                                    onClick={() => setShowAddJobModal(true)}
                                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
                                >
                                    <FaPlus />
                                    <span>Add Job</span>
                                </button>
                            </div>
                        </div>

                        {/* Jobs Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Position</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredJobs.map((job, index) => (
                                        <motion.tr
                                            key={job.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.3, delay: index * 0.1 }}
                                            className="hover:bg-gray-50"
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-10 w-10">
                                                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 flex items-center justify-center text-white font-semibold">
                                                            <FaBriefcase />
                                                        </div>
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">{job.title}</div>
                                                        <div className="text-sm text-gray-500">{job.salary}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <FaBuilding className="text-gray-400 mr-2" />
                                                    <span className="text-sm text-gray-900">{job.company}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <FaMapMarkerAlt className="text-gray-400 mr-2" />
                                                    <span className="text-sm text-gray-500">{job.location}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    job.type === 'internship' 
                                                        ? 'bg-blue-100 text-blue-800' 
                                                        : 'bg-green-100 text-green-800'
                                                }`}>
                                                    {job.type}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    job.isActive 
                                                        ? 'bg-green-100 text-green-800' 
                                                        : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {job.isActive ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex space-x-2">
                                                    <button
                                                        onClick={() => {
                                                            setEditingJob({ ...job });
                                                            setShowEditJobModal(true);
                                                        }}
                                                        className="text-green-600 hover:text-green-900"
                                                        title="Edit Job"
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteJob(job.id)}
                                                        className="text-red-600 hover:text-red-900"
                                                        title="Delete Job"
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                    <a
                                                        href={job.applicationLink}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-blue-600 hover:text-blue-900"
                                                        title="View Application Link"
                                                    >
                                                        <FaExternalLinkAlt />
                                                    </a>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}

                {/* Events Management Section */}
                {activeTab === 'events' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-white rounded-xl shadow-sm border border-gray-200"
                    >
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                                <h2 className="text-xl font-semibold text-gray-900">Events Management</h2>
                                <button 
                                    onClick={() => setShowAddEventModal(true)}
                                    className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition-colors flex items-center space-x-2"
                                >
                                    <FaPlus />
                                    <span>Add Event</span>
                                </button>
                            </div>
                        </div>

                        {/* Events Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Organizer</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredEvents.map((event, index) => (
                                        <motion.tr
                                            key={event.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.3, delay: index * 0.1 }}
                                            className="hover:bg-gray-50"
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-10 w-10">
                                                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-pink-400 to-red-400 flex items-center justify-center text-white font-semibold">
                                                            <FaCalendarCheck />
                                                        </div>
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">{event.title}</div>
                                                        <div className="text-sm text-gray-500">{event.description}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <FaCalendarAlt className="text-gray-400 mr-2" />
                                                    <div>
                                                        <div className="text-sm text-gray-900">{event.date}</div>
                                                        <div className="text-sm text-gray-500">{event.time}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <FaMapMarkerAlt className="text-gray-400 mr-2" />
                                                    <span className="text-sm text-gray-500">{event.location}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {event.organizer}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    event.isActive 
                                                        ? 'bg-green-100 text-green-800' 
                                                        : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {event.isActive ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex space-x-2">
                                                    <button
                                                        onClick={() => {
                                                            setEditingEvent({ ...event });
                                                            setShowEditEventModal(true);
                                                        }}
                                                        className="text-green-600 hover:text-green-900"
                                                        title="Edit Event"
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteEvent(event.id)}
                                                        className="text-red-600 hover:text-red-900"
                                                        title="Delete Event"
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}

                {/* News Management Section */}
                {activeTab === 'news' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-white rounded-xl shadow-sm border border-gray-200"
                    >
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                                <h2 className="text-xl font-semibold text-gray-900">News Management</h2>
                                <button 
                                    onClick={() => setShowAddNewsModal(true)}
                                    className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors flex items-center space-x-2"
                                >
                                    <FaPlus />
                                    <span>Add News</span>
                                </button>
                            </div>
                        </div>

                        {/* News Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Article</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Author</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Publish Date</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredNews.map((newsItem, index) => (
                                        <motion.tr
                                            key={newsItem.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.3, delay: index * 0.1 }}
                                            className="hover:bg-gray-50"
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-10 w-10">
                                                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 flex items-center justify-center text-white font-semibold">
                                                            <FaNewspaper />
                                                        </div>
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">{newsItem.title}</div>
                                                        <div className="text-sm text-gray-500">{newsItem.content.substring(0, 100)}...</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    newsItem.category === 'academic' ? 'bg-blue-100 text-blue-800' :
                                                    newsItem.category === 'research' ? 'bg-green-100 text-green-800' :
                                                    newsItem.category === 'campus' ? 'bg-purple-100 text-purple-800' :
                                                    'bg-gray-100 text-gray-800'
                                                }`}>
                                                    {newsItem.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {newsItem.author}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <FaCalendarAlt className="text-gray-400 mr-2" />
                                                    <span className="text-sm text-gray-500">{newsItem.publishDate}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    newsItem.isPublished 
                                                        ? 'bg-green-100 text-green-800' 
                                                        : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {newsItem.isPublished ? 'Published' : 'Draft'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex space-x-2">
                                                    <button
                                                        onClick={() => {
                                                            setEditingNews({ ...newsItem });
                                                            setShowEditNewsModal(true);
                                                        }}
                                                        className="text-green-600 hover:text-green-900"
                                                        title="Edit News"
                                                    >
                                                        <FaEdit />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteNews(newsItem.id)}
                                                        className="text-red-600 hover:text-red-900"
                                                        title="Delete News"
                                                    >
                                                        <FaTrash />
                                                    </button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* User Details Modal */}
            {showUserModal && selectedUser && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-xl max-w-md w-full p-6"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">User Details</h3>
                            <button
                                onClick={() => setShowUserModal(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                ×
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                                <div className="h-12 w-12 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-white font-semibold">
                                    {selectedUser.fullName?.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h4 className="font-semibold">{selectedUser.fullName}</h4>
                                    <p className="text-sm text-gray-500">{selectedUser.role}</p>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center space-x-2 text-sm">
                                    <FaEnvelope className="text-gray-400" />
                                    <span>{selectedUser.email}</span>
                                </div>
                                {selectedUser.phone && (
                                    <div className="flex items-center space-x-2 text-sm">
                                        <FaPhone className="text-gray-400" />
                                        <span>{selectedUser.phone}</span>
                                    </div>
                                )}
                                {selectedUser.prn && (
                                    <div className="flex items-center space-x-2 text-sm">
                                        <FaMapMarkerAlt className="text-gray-400" />
                                        <span>PRN: {selectedUser.prn}</span>
                                    </div>
                                )}
                                {selectedUser.branch && (
                                    <div className="flex items-center space-x-2 text-sm">
                                        <FaCalendarAlt className="text-gray-400" />
                                        <span>Branch: {selectedUser.branch}</span>
                                    </div>
                                )}
                                {selectedUser.degree && (
                                    <div className="flex items-center space-x-2 text-sm">
                                        <FaCalendarAlt className="text-gray-400" />
                                        <span>Degree: {selectedUser.degree}</span>
                                    </div>
                                )}
                                {selectedUser.role === 'student' && selectedUser.year && (
                                    <div className="flex items-center space-x-2 text-sm">
                                        <FaCalendarAlt className="text-gray-400" />
                                        <span>Year: {selectedUser.year}</span>
                                    </div>
                                )}
                                {selectedUser.role === 'alumni' && selectedUser.companyName && (
                                    <div className="flex items-center space-x-2 text-sm">
                                        <FaCalendarAlt className="text-gray-400" />
                                        <span>Company: {selectedUser.companyName}</span>
                                    </div>
                                )}
                                {selectedUser.role === 'alumni' && selectedUser.designation && (
                                    <div className="flex items-center space-x-2 text-sm">
                                        <FaCalendarAlt className="text-gray-400" />
                                        <span>Designation: {selectedUser.designation}</span>
                                    </div>
                                )}
                                {selectedUser.role === 'alumni' && selectedUser.passoutYear && (
                                    <div className="flex items-center space-x-2 text-sm">
                                        <FaCalendarAlt className="text-gray-400" />
                                        <span>Passout Year: {selectedUser.passoutYear}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="mt-6 flex space-x-3">
                            <button
                                onClick={() => setShowUserModal(false)}
                                className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                            >
                                Close
                            </button>
                            <button
                                onClick={() => {
                                    setShowUserModal(false);
                                    setEditingUser({ ...selectedUser });
                                    setShowEditModal(true);
                                }}
                                className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors"
                            >
                                Edit User
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Edit User Modal */}
            {showEditModal && editingUser && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">Edit User</h3>
                            <button
                                onClick={() => {
                                    setShowEditModal(false);
                                    setEditingUser(null);
                                }}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                ×
                            </button>
                        </div>
                        
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            editUser(editingUser);
                        }} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        value={editingUser.fullName || ''}
                                        onChange={(e) => setEditingUser({...editingUser, fullName: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input
                                        type="email"
                                        value={editingUser.email || ''}
                                        onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                    <input
                                        type="tel"
                                        value={editingUser.phone || ''}
                                        onChange={(e) => setEditingUser({...editingUser, phone: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">PRN</label>
                                    <input
                                        type="text"
                                        value={editingUser.prn || ''}
                                        onChange={(e) => setEditingUser({...editingUser, prn: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Degree</label>
                                    <input
                                        type="text"
                                        value={editingUser.degree || ''}
                                        onChange={(e) => setEditingUser({...editingUser, degree: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Branch</label>
                                    <input
                                        type="text"
                                        value={editingUser.branch || ''}
                                        onChange={(e) => setEditingUser({...editingUser, branch: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                    <select
                                        value={editingUser.status || 'active'}
                                        onChange={(e) => setEditingUser({...editingUser, status: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>
                                
                                {editingUser.role === 'student' && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                                        <input
                                            type="number"
                                            min="1"
                                            max="4"
                                            value={editingUser.year || ''}
                                            onChange={(e) => setEditingUser({...editingUser, year: parseInt(e.target.value)})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        />
                                    </div>
                                )}
                                
                                {editingUser.role === 'alumni' && (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                                            <input
                                                type="text"
                                                value={editingUser.companyName || ''}
                                                onChange={(e) => setEditingUser({...editingUser, companyName: e.target.value})}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Designation</label>
                                            <input
                                                type="text"
                                                value={editingUser.designation || ''}
                                                onChange={(e) => setEditingUser({...editingUser, designation: e.target.value})}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Passout Year</label>
                                            <input
                                                type="number"
                                                min="2000"
                                                max="2030"
                                                value={editingUser.passoutYear || ''}
                                                onChange={(e) => setEditingUser({...editingUser, passoutYear: parseInt(e.target.value)})}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                            />
                                        </div>
                                    </>
                                )}
                            </div>
                            
                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowEditModal(false);
                                        setEditingUser(null);
                                    }}
                                    className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={editLoading}
                                    className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
                                >
                                    {editLoading ? 'Updating...' : 'Update User'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}

            {/* Add User Modal */}
            {showAddUserModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
                    >
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-semibold text-gray-900">Add New User</h3>
                                <button
                                    onClick={() => {
                                        setShowAddUserModal(false);
                                        resetNewUserForm();
                                    }}
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        
                        <form onSubmit={handleAddUser} className="p-6 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Full Name * 
                                        <span className="text-xs text-gray-500 ml-1">(as it appears on official documents)</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={newUser.fullName}
                                        onChange={(e) => setNewUser({...newUser, fullName: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter full name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Email * 
                                        <span className="text-xs text-gray-500 ml-1">(will be used for login)</span>
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={newUser.email}
                                        onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter email address"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Phone 
                                        <span className="text-xs text-gray-500 ml-1">(optional)</span>
                                    </label>
                                    <input
                                        type="tel"
                                        value={newUser.phone}
                                        onChange={(e) => setNewUser({...newUser, phone: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter phone number"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        PRN * 
                                        <span className="text-xs text-gray-500 ml-1">(Permanent Registration Number)</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={newUser.prn}
                                        onChange={(e) => setNewUser({...newUser, prn: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter PRN"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Degree 
                                        <span className="text-xs text-gray-500 ml-1">(e.g., B.Tech, M.Tech)</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={newUser.degree}
                                        onChange={(e) => setNewUser({...newUser, degree: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter degree"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Branch 
                                        <span className="text-xs text-gray-500 ml-1">(e.g., Computer Science)</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={newUser.branch}
                                        onChange={(e) => setNewUser({...newUser, branch: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter branch"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Role * 
                                        <span className="text-xs text-gray-500 ml-1">(student or alumni)</span>
                                    </label>
                                    <select
                                        required
                                        value={newUser.role}
                                        onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    >
                                        <option value="student">Student</option>
                                        <option value="alumni">Alumni</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Password * 
                                        <span className="text-xs text-gray-500 ml-1">(minimum 6 characters)</span>
                                    </label>
                                    <input
                                        type="password"
                                        required
                                        value={newUser.password}
                                        onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter password"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Confirm Password * 
                                        <span className="text-xs text-gray-500 ml-1">(must match password)</span>
                                    </label>
                                    <input
                                        type="password"
                                        required
                                        value={newUser.confirmPassword}
                                        onChange={(e) => setNewUser({...newUser, confirmPassword: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Confirm password"
                                    />
                                </div>
                                
                                {newUser.role === 'student' && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Year 
                                            <span className="text-xs text-gray-500 ml-1">(current academic year)</span>
                                        </label>
                                        <input
                                            type="number"
                                            min="1"
                                            max="4"
                                            value={newUser.year}
                                            onChange={(e) => setNewUser({...newUser, year: parseInt(e.target.value)})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                            placeholder="Select year"
                                        />
                                    </div>
                                )}
                                
                                {newUser.role === 'alumni' && (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Company 
                                                <span className="text-xs text-gray-500 ml-1">(current employer)</span>
                                            </label>
                                            <input
                                                type="text"
                                                value={newUser.companyName}
                                                onChange={(e) => setNewUser({...newUser, companyName: e.target.value})}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                placeholder="Enter company name"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Designation 
                                                <span className="text-xs text-gray-500 ml-1">(job title)</span>
                                            </label>
                                            <input
                                                type="text"
                                                value={newUser.designation}
                                                onChange={(e) => setNewUser({...newUser, designation: e.target.value})}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                placeholder="Enter job title"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Passout Year 
                                                <span className="text-xs text-gray-500 ml-1">(year of graduation)</span>
                                            </label>
                                            <input
                                                type="number"
                                                min="2000"
                                                max="2030"
                                                value={newUser.passoutYear}
                                                onChange={(e) => setNewUser({...newUser, passoutYear: parseInt(e.target.value)})}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                placeholder="Select year"
                                            />
                                        </div>
                                    </>
                                )}
                            </div>
                            
                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowAddUserModal(false);
                                        resetNewUserForm();
                                    }}
                                    className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={addUserLoading}
                                    className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
                                >
                                    {addUserLoading ? 'Creating...' : 'Create User'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}

            {/* Add Job Modal */}
            {showAddJobModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                    >
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-semibold text-gray-900">Add New Job/Internship</h3>
                                <button
                                    onClick={() => {
                                        setShowAddJobModal(false);
                                        resetNewJobForm();
                                    }}
                                    className="text-gray-400 hover:text-gray-600 text-2xl"
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                        
                        <form onSubmit={handleAddJob} className="p-6 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Job Title *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={newJob.title}
                                        onChange={(e) => setNewJob({...newJob, title: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        placeholder="e.g., Software Engineer Intern"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Company *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={newJob.company}
                                        onChange={(e) => setNewJob({...newJob, company: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        placeholder="e.g., Google"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Location *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={newJob.location}
                                        onChange={(e) => setNewJob({...newJob, location: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        placeholder="e.g., Mountain View, CA"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Job Type *
                                    </label>
                                    <select
                                        required
                                        value={newJob.type}
                                        onChange={(e) => setNewJob({...newJob, type: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    >
                                        <option value="full-time">Full Time</option>
                                        <option value="part-time">Part Time</option>
                                        <option value="internship">Internship</option>
                                        <option value="contract">Contract</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Salary/Stipend
                                    </label>
                                    <input
                                        type="text"
                                        value={newJob.salary}
                                        onChange={(e) => setNewJob({...newJob, salary: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        placeholder="e.g., $8,000/month"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Application Deadline
                                    </label>
                                    <input
                                        type="date"
                                        value={newJob.deadline}
                                        onChange={(e) => setNewJob({...newJob, deadline: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Application Link
                                    </label>
                                    <input
                                        type="url"
                                        value={newJob.applicationLink}
                                        onChange={(e) => setNewJob({...newJob, applicationLink: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        placeholder="https://company.com/careers"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Status
                                    </label>
                                    <select
                                        value={newJob.isActive}
                                        onChange={(e) => setNewJob({...newJob, isActive: e.target.value === 'true'})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    >
                                        <option value={true}>Active</option>
                                        <option value={false}>Inactive</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Job Description *
                                </label>
                                <textarea
                                    required
                                    rows={4}
                                    value={newJob.description}
                                    onChange={(e) => setNewJob({...newJob, description: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    placeholder="Describe the role, responsibilities, and what the company is looking for..."
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Requirements & Qualifications
                                </label>
                                <textarea
                                    rows={3}
                                    value={newJob.requirements}
                                    onChange={(e) => setNewJob({...newJob, requirements: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    placeholder="List the required skills, experience, and qualifications..."
                                />
                            </div>
                            
                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowAddJobModal(false);
                                        resetNewJobForm();
                                    }}
                                    className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={addUserLoading}
                                    className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
                                >
                                    {addUserLoading ? 'Creating...' : 'Create Job'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}

            {/* Edit Job Modal */}
            {showEditJobModal && editingJob && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                    >
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-semibold text-gray-900">Edit Job/Internship</h3>
                                <button
                                    onClick={() => {
                                        setShowEditJobModal(false);
                                        setEditingJob(null);
                                    }}
                                    className="text-gray-400 hover:text-gray-600 text-2xl"
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                        
                        <form onSubmit={(e) => { e.preventDefault(); handleEditJob(editingJob); }} className="p-6 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Job Title *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={editingJob.title}
                                        onChange={(e) => setEditingJob({...editingJob, title: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Company *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={editingJob.company}
                                        onChange={(e) => setEditingJob({...editingJob, company: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Location *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={editingJob.location}
                                        onChange={(e) => setEditingJob({...editingJob, location: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Job Type *
                                    </label>
                                    <select
                                        required
                                        value={editingJob.type}
                                        onChange={(e) => setEditingJob({...editingJob, type: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    >
                                        <option value="full-time">Full Time</option>
                                        <option value="part-time">Part Time</option>
                                        <option value="internship">Internship</option>
                                        <option value="contract">Contract</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Salary/Stipend
                                    </label>
                                    <input
                                        type="text"
                                        value={editingJob.salary}
                                        onChange={(e) => setEditingJob({...editingJob, salary: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Application Deadline
                                    </label>
                                    <input
                                        type="date"
                                        value={editingJob.deadline}
                                        onChange={(e) => setEditingJob({...editingJob, deadline: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Application Link
                                    </label>
                                    <input
                                        type="url"
                                        value={editingJob.applicationLink}
                                        onChange={(e) => setEditingJob({...editingJob, applicationLink: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Status
                                    </label>
                                    <select
                                        value={editingJob.isActive}
                                        onChange={(e) => setEditingJob({...editingJob, isActive: e.target.value === 'true'})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    >
                                        <option value={true}>Active</option>
                                        <option value={false}>Inactive</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Job Description *
                                </label>
                                <textarea
                                    required
                                    rows={4}
                                    value={editingJob.description}
                                    onChange={(e) => setEditingJob({...editingJob, description: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Requirements & Qualifications
                                </label>
                                <textarea
                                    rows={3}
                                    value={editingJob.requirements}
                                    onChange={(e) => setEditingJob({...editingJob, requirements: e.target.value})}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                />
                            </div>
                            
                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowEditJobModal(false);
                                        setEditingJob(null);
                                    }}
                                    className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={editLoading}
                                    className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
                                >
                                    {editLoading ? 'Updating...' : 'Update Job'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}

            {/* Add Event Modal */}
            {showAddEventModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
                    >
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-semibold text-gray-900">Add New Event</h3>
                                <button
                                    onClick={() => {
                                        setShowAddEventModal(false);
                                        resetNewEventForm();
                                    }}
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        
                        <form onSubmit={handleAddEvent} className="p-6 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Title * 
                                        <span className="text-xs text-gray-500 ml-1">(e.g., Alumni Networking Event)</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={newEvent.title}
                                        onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter event title"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Description * 
                                        <span className="text-xs text-gray-500 ml-1">(event details and purpose)</span>
                                    </label>
                                    <textarea
                                        value={newEvent.description}
                                        onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                                        rows="4"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter event description"
                                    ></textarea>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Date * 
                                        <span className="text-xs text-gray-500 ml-1">(e.g., 2024-02-15)</span>
                                    </label>
                                    <input
                                        type="date"
                                        required
                                        value={newEvent.date}
                                        onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Time * 
                                        <span className="text-xs text-gray-500 ml-1">(e.g., 18:00)</span>
                                    </label>
                                    <input
                                        type="time"
                                        required
                                        value={newEvent.time}
                                        onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Location * 
                                        <span className="text-xs text-gray-500 ml-1">(e.g., Main Campus Auditorium)</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={newEvent.location}
                                        onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter event location"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Organizer * 
                                        <span className="text-xs text-gray-500 ml-1">(e.g., Alumni Relations Office)</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={newEvent.organizer}
                                        onChange={(e) => setNewEvent({...newEvent, organizer: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter event organizer"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Max Attendees * 
                                        <span className="text-xs text-gray-500 ml-1">(e.g., 200)</span>
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        value={newEvent.maxAttendees}
                                        onChange={(e) => setNewEvent({...newEvent, maxAttendees: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter max attendees"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Status * 
                                        <span className="text-xs text-gray-500 ml-1">(Active or Inactive)</span>
                                    </label>
                                    <select
                                        required
                                        value={newEvent.isActive ? 'true' : 'false'}
                                        onChange={(e) => setNewEvent({...newEvent, isActive: e.target.value === 'true'})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    >
                                        <option value="true">Active</option>
                                        <option value="false">Inactive</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowAddEventModal(false);
                                        resetNewEventForm();
                                    }}
                                    className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={addUserLoading}
                                    className="flex-1 bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700 transition-colors disabled:opacity-50"
                                >
                                    {addUserLoading ? 'Creating...' : 'Create Event'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}

            {/* Edit Event Modal */}
            {showEditEventModal && editingEvent && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">Edit Event</h3>
                            <button
                                onClick={() => {
                                    setShowEditEventModal(false);
                                    setEditingEvent(null);
                                }}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                ×
                            </button>
                        </div>
                        
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            handleEditEvent(editingEvent);
                        }} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                    <input
                                        type="text"
                                        value={editingEvent.title || ''}
                                        onChange={(e) => setEditingEvent({...editingEvent, title: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                    <textarea
                                        value={editingEvent.description || ''}
                                        onChange={(e) => setEditingEvent({...editingEvent, description: e.target.value})}
                                        rows="4"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    ></textarea>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                                    <input
                                        type="date"
                                        value={editingEvent.date || ''}
                                        onChange={(e) => setEditingEvent({...editingEvent, date: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                                    <input
                                        type="time"
                                        value={editingEvent.time || ''}
                                        onChange={(e) => setEditingEvent({...editingEvent, time: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                    <input
                                        type="text"
                                        value={editingEvent.location || ''}
                                        onChange={(e) => setEditingEvent({...editingEvent, location: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Organizer</label>
                                    <input
                                        type="text"
                                        value={editingEvent.organizer || ''}
                                        onChange={(e) => setEditingEvent({...editingEvent, organizer: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Max Attendees</label>
                                    <input
                                        type="number"
                                        value={editingEvent.maxAttendees || ''}
                                        onChange={(e) => setEditingEvent({...editingEvent, maxAttendees: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                    <select
                                        value={editingEvent.isActive ? 'true' : 'false'}
                                        onChange={(e) => setEditingEvent({...editingEvent, isActive: e.target.value === 'true'})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    >
                                        <option value="true">Active</option>
                                        <option value="false">Inactive</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowEditEventModal(false);
                                        setEditingEvent(null);
                                    }}
                                    className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={editLoading}
                                    className="flex-1 bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700 transition-colors disabled:opacity-50"
                                >
                                    {editLoading ? 'Updating...' : 'Update Event'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}

            {/* Add News Modal */}
            {showAddNewsModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
                    >
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-semibold text-gray-900">Add New News</h3>
                                <button
                                    onClick={() => {
                                        setShowAddNewsModal(false);
                                        resetNewNewsForm();
                                    }}
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        
                        <form onSubmit={handleAddNews} className="p-6 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Title * 
                                        <span className="text-xs text-gray-500 ml-1">(e.g., University Ranks #1 in Engineering)</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={newNews.title}
                                        onChange={(e) => setNewNews({...newNews, title: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter news title"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Content * 
                                        <span className="text-xs text-gray-500 ml-1">(full news article)</span>
                                    </label>
                                    <textarea
                                        value={newNews.content}
                                        onChange={(e) => setNewNews({...newNews, content: e.target.value})}
                                        rows="4"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter news content"
                                    ></textarea>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Category * 
                                        <span className="text-xs text-gray-500 ml-1">(e.g., academic, research, campus)</span>
                                    </label>
                                    <select
                                        required
                                        value={newNews.category}
                                        onChange={(e) => setNewNews({...newNews, category: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    >
                                        <option value="academic">Academic</option>
                                        <option value="research">Research</option>
                                        <option value="campus">Campus</option>
                                        <option value="general">General</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Author * 
                                        <span className="text-xs text-gray-500 ml-1">(e.g., University Communications)</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={newNews.author}
                                        onChange={(e) => setNewNews({...newNews, author: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        placeholder="Enter news author"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Publish Date * 
                                        <span className="text-xs text-gray-500 ml-1">(e.g., 2024-01-20)</span>
                                    </label>
                                    <input
                                        type="date"
                                        required
                                        value={newNews.publishDate}
                                        onChange={(e) => setNewNews({...newNews, publishDate: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Status * 
                                        <span className="text-xs text-gray-500 ml-1">(Published or Draft)</span>
                                    </label>
                                    <select
                                        required
                                        value={newNews.isPublished ? 'true' : 'false'}
                                        onChange={(e) => setNewNews({...newNews, isPublished: e.target.value === 'true'})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    >
                                        <option value="true">Published</option>
                                        <option value="false">Draft</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowAddNewsModal(false);
                                        resetNewNewsForm();
                                    }}
                                    className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={addUserLoading}
                                    className="flex-1 bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-700 transition-colors disabled:opacity-50"
                                >
                                    {addUserLoading ? 'Creating...' : 'Create News'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}

            {/* Edit News Modal */}
            {showEditNewsModal && editingNews && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">Edit News</h3>
                            <button
                                onClick={() => {
                                    setShowEditNewsModal(false);
                                    setEditingNews(null);
                                }}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                ×
                            </button>
                        </div>
                        
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            handleEditNews(editingNews);
                        }} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                    <input
                                        type="text"
                                        value={editingNews.title || ''}
                                        onChange={(e) => setEditingNews({...editingNews, title: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                                    <textarea
                                        value={editingNews.content || ''}
                                        onChange={(e) => setEditingNews({...editingNews, content: e.target.value})}
                                        rows="4"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    ></textarea>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                    <select
                                        value={editingNews.category || 'general'}
                                        onChange={(e) => setEditingNews({...editingNews, category: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    >
                                        <option value="academic">Academic</option>
                                        <option value="research">Research</option>
                                        <option value="campus">Campus</option>
                                        <option value="general">General</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
                                    <input
                                        type="text"
                                        value={editingNews.author || ''}
                                        onChange={(e) => setEditingNews({...editingNews, author: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Publish Date</label>
                                    <input
                                        type="date"
                                        value={editingNews.publishDate || ''}
                                        onChange={(e) => setEditingNews({...editingNews, publishDate: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                    <select
                                        value={editingNews.isPublished ? 'true' : 'false'}
                                        onChange={(e) => setEditingNews({...editingNews, isPublished: e.target.value === 'true'})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    >
                                        <option value="true">Published</option>
                                        <option value="false">Draft</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowEditNewsModal(false);
                                        setEditingNews(null);
                                    }}
                                    className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={editLoading}
                                    className="flex-1 bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-700 transition-colors disabled:opacity-50"
                                >
                                    {editLoading ? 'Updating...' : 'Update News'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard; 