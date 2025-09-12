package com.alumniconnect.backend.controller;

import com.alumniconnect.backend.dto.AuthResponse;
import com.alumniconnect.backend.dto.LoginRequest;
import com.alumniconnect.backend.model.User;
import com.alumniconnect.backend.service.AuthService;
import com.alumniconnect.backend.service.FirebaseDatabaseService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.google.firebase.auth.FirebaseAuth;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private FirebaseDatabaseService firebaseDatabaseService;

    @PostMapping("/signup")
    public ResponseEntity<AuthResponse> signup(@Valid @RequestBody User user) {
        AuthResponse response = authService.register(user);
        
        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest loginRequest) {
        AuthResponse response = authService.login(loginRequest);
        
        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/test")
    public ResponseEntity<String> test() {
        return ResponseEntity.ok("Backend is running!");
    }

    @GetMapping("/test-firebase")
    public ResponseEntity<String> testFirebase() {
        try {
            // Test Firebase Auth connection
            FirebaseAuth firebaseAuth = FirebaseAuth.getInstance();
            firebaseAuth.listUsers(null);
            return ResponseEntity.ok("Firebase Authentication is properly configured!");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Firebase Authentication Error: " + e.getMessage());
        }
    }
} 