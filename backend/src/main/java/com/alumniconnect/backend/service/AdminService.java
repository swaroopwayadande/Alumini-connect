package com.alumniconnect.backend.service;

import com.alumniconnect.backend.dto.AdminAuthResponse;
import com.alumniconnect.backend.dto.AdminLoginRequest;
import com.alumniconnect.backend.model.Admin;
import com.alumniconnect.backend.model.User;
import com.alumniconnect.backend.util.JwtUtil;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthException;
import com.google.firebase.auth.FirebaseToken;
import com.google.firebase.auth.UserRecord;
import com.google.firebase.database.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutionException;

@Service
public class AdminService {

    @Autowired
    private FirebaseDatabaseService firebaseDatabaseService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private FirebaseDatabase database;

    @Autowired
    private FirebaseAuth firebaseAuth;

    // Dummy admin for development/testing
    private static final String DUMMY_ADMIN_EMAIL = "admin@gmail.com";
    private static final String DUMMY_ADMIN_PASSWORD = "admin@123";
    private static final String DUMMY_ADMIN_TOKEN = "dummy-admin-token-12345";

    public AdminAuthResponse adminLogin(AdminLoginRequest loginRequest) {
        AdminAuthResponse response = new AdminAuthResponse();

        // Check for dummy admin first
        if (DUMMY_ADMIN_EMAIL.equals(loginRequest.getUsername()) && 
            DUMMY_ADMIN_PASSWORD.equals(loginRequest.getPassword())) {
            response.setSuccess(true);
            response.setToken(DUMMY_ADMIN_TOKEN);
            response.setMessage("Dummy admin login successful");
            return response;
        }
        
        try {
            // Check if admin exists in Firebase Auth
            UserRecord userRecord = firebaseAuth.getUserByEmail(loginRequest.getUsername() + "@admin.alumniconnect.com");
            
            // Verify admin in database
            DatabaseReference adminRef = database.getReference("admins").child(userRecord.getUid());
            CompletableFuture<DataSnapshot> future = new CompletableFuture<>();
            
            adminRef.addListenerForSingleValueEvent(new ValueEventListener() {
                @Override
                public void onDataChange(DataSnapshot snapshot) {
                    future.complete(snapshot);
                }

                @Override
                public void onCancelled(DatabaseError error) {
                    future.completeExceptionally(new RuntimeException("Failed to get admin: " + error.getMessage()));
                }
            });
            
            DataSnapshot snapshot = future.get();
            
            if (snapshot.exists()) {
                Admin admin = snapshot.getValue(Admin.class);
                
                // Verify password (in production, use proper password hashing)
                if (admin != null && admin.getPassword().equals(loginRequest.getPassword())) {
                    // Generate custom token for admin
                    String customToken = firebaseAuth.createCustomToken(userRecord.getUid(), 
                        Map.of("role", "admin", "adminId", userRecord.getUid()));
                    
                    // Update last login
                    admin.setLastLoginAt(System.currentTimeMillis());
                    adminRef.setValueAsync(admin);
                    
                    response.setSuccess(true);
                    response.setToken(customToken);
                    response.setAdmin(admin);
                    response.setMessage("Admin login successful");
                } else {
                    response.setSuccess(false);
                    response.setMessage("Invalid credentials");
                }
            } else {
                response.setSuccess(false);
                response.setMessage("Admin not found");
            }
            
        } catch (FirebaseAuthException | InterruptedException | ExecutionException e) {
            response.setSuccess(false);
            response.setMessage("Authentication failed: " + e.getMessage());
        }
        
        return response;
    }

    // Get admin statistics
    public Map<String, Object> getAdminStats() {
        Map<String, Object> stats = new HashMap<>();
        
        try {
            // Get total users count
            DatabaseReference usersRef = database.getReference("users");
            CompletableFuture<DataSnapshot> future = new CompletableFuture<>();
            
            usersRef.addListenerForSingleValueEvent(new ValueEventListener() {
                @Override
                public void onDataChange(DataSnapshot snapshot) {
                    future.complete(snapshot);
                }

                @Override
                public void onCancelled(DatabaseError error) {
                    future.completeExceptionally(new RuntimeException("Failed to get users: " + error.getMessage()));
                }
            });
            
            DataSnapshot usersSnapshot = future.get();
            
            long totalUsers = usersSnapshot.getChildrenCount();
            long students = 0;
            long alumni = 0;
            long activeUsers = 0;
            
            for (DataSnapshot userSnapshot : usersSnapshot.getChildren()) {
                User user = userSnapshot.getValue(User.class);
                if (user != null) {
                    if ("student".equals(user.getRole())) {
                        students++;
                    } else if ("alumni".equals(user.getRole())) {
                        alumni++;
                    }
                    if ("active".equals(user.getStatus())) {
                        activeUsers++;
                    }
                }
            }
            
            stats.put("totalUsers", totalUsers);
            stats.put("students", students);
            stats.put("alumni", alumni);
            stats.put("activeUsers", activeUsers);
            
        } catch (InterruptedException | ExecutionException e) {
            stats.put("error", "Failed to fetch statistics: " + e.getMessage());
        }
        
        return stats;
    }

    // Get all users
    public List<User> getAllUsers() {
        List<User> users = new ArrayList<>();
        
        try {
            DatabaseReference usersRef = database.getReference("users");
            CompletableFuture<DataSnapshot> future = new CompletableFuture<>();
            
            usersRef.addListenerForSingleValueEvent(new ValueEventListener() {
                @Override
                public void onDataChange(DataSnapshot snapshot) {
                    future.complete(snapshot);
                }

                @Override
                public void onCancelled(DatabaseError error) {
                    future.completeExceptionally(new RuntimeException("Failed to get users: " + error.getMessage()));
                }
            });
            
            DataSnapshot snapshot = future.get();
            
            for (DataSnapshot userSnapshot : snapshot.getChildren()) {
                User user = userSnapshot.getValue(User.class);
                if (user != null) {
                    user.setUid(userSnapshot.getKey());
                    users.add(user);
                }
            }
            
        } catch (InterruptedException | ExecutionException e) {
            // Handle error
        }
        
        return users;
    }

    // Get user by ID
    public User getUserById(String userId) {
        try {
            DatabaseReference userRef = database.getReference("users").child(userId);
            CompletableFuture<DataSnapshot> future = new CompletableFuture<>();
            
            userRef.addListenerForSingleValueEvent(new ValueEventListener() {
                @Override
                public void onDataChange(DataSnapshot snapshot) {
                    future.complete(snapshot);
                }

                @Override
                public void onCancelled(DatabaseError error) {
                    future.completeExceptionally(new RuntimeException("Failed to get user: " + error.getMessage()));
                }
            });
            
            DataSnapshot snapshot = future.get();
            
            if (snapshot.exists()) {
                User user = snapshot.getValue(User.class);
                if (user != null) {
                    user.setUid(userId);
                    return user;
                }
            }
            
        } catch (InterruptedException | ExecutionException e) {
            // Handle error
        }
        
        return null;
    }

    // Update user
    public boolean updateUser(String userId, User user) {
        try {
            DatabaseReference userRef = database.getReference("users").child(userId);
            userRef.setValueAsync(user);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    // Delete user
    public boolean deleteUser(String userId) {
        try {
            // Delete from Firebase Auth
            firebaseAuth.deleteUser(userId);
            
            // Delete from database
            DatabaseReference userRef = database.getReference("users").child(userId);
            userRef.removeValueAsync();
            
            return true;
        } catch (FirebaseAuthException e) {
            return false;
        }
    }

    // Create admin user
    public AdminAuthResponse createAdmin(Admin admin) {
        AdminAuthResponse response = new AdminAuthResponse();
        
        try {
            // Create user in Firebase Auth
            UserRecord.CreateRequest request = new UserRecord.CreateRequest()
                .setEmail(admin.getUsername() + "@admin.alumniconnect.com")
                .setPassword(admin.getPassword())
                .setDisplayName(admin.getFullName())
                .setEmailVerified(true);
            
            UserRecord userRecord = firebaseAuth.createUser(request);
            admin.setUid(userRecord.getUid());
            
            // Save to database
            DatabaseReference adminRef = database.getReference("admins").child(userRecord.getUid());
            adminRef.setValueAsync(admin);
            
            response.setSuccess(true);
            response.setAdmin(admin);
            response.setMessage("Admin created successfully");
            
        } catch (FirebaseAuthException e) {
            response.setSuccess(false);
            response.setMessage("Failed to create admin: " + e.getMessage());
        }
        
        return response;
    }

    // Verify admin token
    public boolean verifyAdminToken(String token) {
        // Check for dummy admin token first
        if ("dummy-admin-token-12345".equals(token)) {
            return true;
        }
        
        try {
            FirebaseToken decodedToken = firebaseAuth.verifyIdToken(token);
            Map<String, Object> claims = decodedToken.getClaims();
            return "admin".equals(claims.get("role"));
        } catch (FirebaseAuthException e) {
            // Try JWT verification for dummy admin
            try {
                // Extract email from token and validate
                String email = jwtUtil.extractEmail(token);
                return jwtUtil.validateToken(token, email);
            } catch (Exception jwtException) {
                return false;
            }
        }
    }

    // Get admin by token
    public Admin getAdminByToken(String token) {
        // Check for dummy admin token first
        if ("dummy-admin-token-12345".equals(token)) {
            Admin dummyAdmin = new Admin();
            dummyAdmin.setUsername("admin");
            dummyAdmin.setFullName("Dummy Admin");
            dummyAdmin.setRole("admin");
            return dummyAdmin;
        }
        
        try {
            FirebaseToken decodedToken = firebaseAuth.verifyIdToken(token);
            String adminId = (String) decodedToken.getClaims().get("adminId");
            
            if (adminId != null) {
                DatabaseReference adminRef = database.getReference("admins").child(adminId);
                CompletableFuture<DataSnapshot> future = new CompletableFuture<>();
                
                adminRef.addListenerForSingleValueEvent(new ValueEventListener() {
                    @Override
                    public void onDataChange(DataSnapshot snapshot) {
                        future.complete(snapshot);
                    }

                    @Override
                    public void onCancelled(DatabaseError error) {
                        future.completeExceptionally(new RuntimeException("Failed to get admin: " + error.getMessage()));
                    }
                });
                
                DataSnapshot snapshot = future.get();
                
                if (snapshot.exists()) {
                    return snapshot.getValue(Admin.class);
                }
            }
            
        } catch (FirebaseAuthException | InterruptedException | ExecutionException e) {
            // Handle error
        }
        
        return null;
    }

    public User createUser(User user) {
        try {
            // Validate required fields
            if (user.getFullName() == null || user.getFullName().trim().isEmpty()) {
                throw new IllegalArgumentException("Full name is required");
            }
            if (user.getEmail() == null || user.getEmail().trim().isEmpty()) {
                throw new IllegalArgumentException("Email is required");
            }
            if (user.getPassword() == null || user.getPassword().trim().isEmpty()) {
                throw new IllegalArgumentException("Password is required");
            }
            if (user.getPrn() == null || user.getPrn().trim().isEmpty()) {
                throw new IllegalArgumentException("PRN is required");
            }
            if (user.getRole() == null || (!user.getRole().equals("student") && !user.getRole().equals("alumni"))) {
                throw new IllegalArgumentException("Valid role (student or alumni) is required");
            }
            
            // Validate role-specific fields
            if ("student".equals(user.getRole()) && (user.getYear() == null || user.getYear() < 1 || user.getYear() > 4)) {
                throw new IllegalArgumentException("Valid year (1-4) is required for students");
            }
            if ("alumni".equals(user.getRole()) && (user.getPassoutYear() == null || user.getPassoutYear() < 2000 || user.getPassoutYear() > 2030)) {
                throw new IllegalArgumentException("Valid passout year (2000-2030) is required for alumni");
            }
            
            // Generate a unique UID
            String uid = java.util.UUID.randomUUID().toString();
            user.setUid(uid);
            
            // Set default status to active
            user.setStatus("active");
            
            // Try to create user in Firebase Auth if configured
            try {
                UserRecord.CreateRequest request = new UserRecord.CreateRequest()
                        .setEmail(user.getEmail())
                        .setPassword(user.getPassword())
                        .setDisplayName(user.getFullName())
                        .setEmailVerified(false);

                UserRecord userRecord = firebaseAuth.createUser(request);
                uid = userRecord.getUid();
                user.setUid(uid);
            } catch (FirebaseAuthException e) {
                // If Firebase Auth fails, continue with custom UID
                if (!"CONFIGURATION_NOT_FOUND".equals(e.getAuthErrorCode().name())) {
                    throw new RuntimeException("Failed to create Firebase user: " + e.getMessage());
                }
            }
            
            // Store user data in Firebase Realtime Database
            DatabaseReference userRef = database.getReference("users").child(uid);
            userRef.setValueAsync(user).get();
            
            // Clear password from response
            user.setPassword(null);
            user.setConfirmPassword(null);
            
            return user;
            
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }
} 