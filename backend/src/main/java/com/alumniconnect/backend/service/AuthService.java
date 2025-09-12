package com.alumniconnect.backend.service;

import com.alumniconnect.backend.dto.AuthResponse;
import com.alumniconnect.backend.dto.LoginRequest;
import com.alumniconnect.backend.model.User;
import com.alumniconnect.backend.util.JwtUtil;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthException;
import com.google.firebase.auth.UserRecord;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutionException;

@Service
public class AuthService {

    @Autowired
    private FirebaseAuth firebaseAuth;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private FirebaseDatabaseService firebaseDatabaseService;

    public AuthResponse register(User user) {
        try {
            // Validate password confirmation
            if (!user.getPassword().equals(user.getConfirmPassword())) {
                return new AuthResponse("Passwords do not match", false);
            }

            // Check if user already exists by email
            Boolean emailExists = firebaseDatabaseService.checkEmailExists(user.getEmail()).get();
            if (emailExists) {
                return new AuthResponse("User with this email already exists", false);
            }

            // Check if user already exists by PRN
            Boolean prnExists = firebaseDatabaseService.checkPrnExists(user.getPrn()).get();
            if (prnExists) {
                return new AuthResponse("User with this PRN already exists", false);
            }

            // Generate a unique UID (using email hash as fallback)
            String uid = java.util.UUID.randomUUID().toString();
            
            // Try to create user in Firebase Auth first
            try {
                UserRecord.CreateRequest request = new UserRecord.CreateRequest()
                        .setEmail(user.getEmail())
                        .setPassword(user.getPassword())
                        .setDisplayName(user.getFullName())
                        .setEmailVerified(false);

                System.out.println("Attempting to create Firebase user with email: " + user.getEmail());
                UserRecord userRecord = firebaseAuth.createUser(request);
                uid = userRecord.getUid();
                System.out.println("Firebase user created successfully with UID: " + uid);
            } catch (FirebaseAuthException e) {
                System.err.println("Firebase Auth Exception: " + e.getMessage());
                System.err.println("Error Code: " + e.getAuthErrorCode());
                
                // If Firebase Auth fails, continue with custom UID
                if ("CONFIGURATION_NOT_FOUND".equals(e.getAuthErrorCode().name())) {
                    System.out.println("Firebase Auth not configured, using custom UID: " + uid);
                } else {
                    // For other Firebase Auth errors, provide specific error messages
                    String errorMessage = "Registration failed: ";
                    String errorCode = e.getAuthErrorCode().name();
                    
                    switch (errorCode) {
                        case "EMAIL_ALREADY_EXISTS":
                            errorMessage += "A user with this email already exists.";
                            break;
                        case "INVALID_EMAIL":
                            errorMessage += "Invalid email format.";
                            break;
                        case "WEAK_PASSWORD":
                            errorMessage += "Password is too weak. Please use a stronger password.";
                            break;
                        default:
                            errorMessage += e.getMessage();
                    }
                    return new AuthResponse(errorMessage, false);
                }
            }

            // Store additional user data in Firebase Realtime Database
            user.setUid(uid);
            firebaseDatabaseService.saveUser(user).get();

            // Generate JWT token
            String token = jwtUtil.generateToken(uid, user.getEmail(), user.getRole());

            return new AuthResponse(token, user, "User registered successfully");

        } catch (Exception e) {
            System.err.println("General Exception during registration: " + e.getMessage());
            e.printStackTrace();
            return new AuthResponse("Registration failed: " + e.getMessage(), false);
        }
    }

    public AuthResponse login(LoginRequest loginRequest) {
        try {
            User user = null;
            
            // Find user by email or PRN
            if (loginRequest.getEmailOrPrn().contains("@")) {
                // Login by email
                user = firebaseDatabaseService.getUserByEmail(loginRequest.getEmailOrPrn()).get();
            } else {
                // Login by PRN
                user = firebaseDatabaseService.getUserByPrn(loginRequest.getEmailOrPrn()).get();
            }

            if (user == null) {
                return new AuthResponse("User not found", false);
            }

            // Check if role matches
            if (!user.getRole().equals(loginRequest.getRole())) {
                return new AuthResponse("Invalid role for this user", false);
            }

            // Verify password (in production, use proper password hashing)
            if (!user.getPassword().equals(loginRequest.getPassword())) {
                return new AuthResponse("Invalid password", false);
            }

            // Generate JWT token
            String token = jwtUtil.generateToken(user.getUid(), user.getEmail(), user.getRole());

            return new AuthResponse(token, user, "Login successful");

        } catch (Exception e) {
            return new AuthResponse("Login failed: " + e.getMessage(), false);
        }
    }

    public User getUserByUid(String uid) {
        try {
            return firebaseDatabaseService.getUserByUid(uid).get();
        } catch (Exception e) {
            return null;
        }
    }

    public User getUserByEmail(String email) {
        try {
            return firebaseDatabaseService.getUserByEmail(email).get();
        } catch (Exception e) {
            return null;
        }
    }

    public User getUserByPrn(String prn) {
        try {
            return firebaseDatabaseService.getUserByPrn(prn).get();
        } catch (Exception e) {
            return null;
        }
    }
} 