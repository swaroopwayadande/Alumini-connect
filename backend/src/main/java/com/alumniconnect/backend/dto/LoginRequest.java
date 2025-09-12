package com.alumniconnect.backend.dto;

import jakarta.validation.constraints.NotBlank;

public class LoginRequest {
    @NotBlank(message = "Email or PRN is required")
    private String emailOrPrn;
    
    @NotBlank(message = "Password is required")
    private String password;
    
    @NotBlank(message = "Role is required")
    private String role; // "student" or "alumni"

    // Default constructor
    public LoginRequest() {}

    // Constructor with all fields
    public LoginRequest(String emailOrPrn, String password, String role) {
        this.emailOrPrn = emailOrPrn;
        this.password = password;
        this.role = role;
    }

    // Getters and Setters
    public String getEmailOrPrn() {
        return emailOrPrn;
    }

    public void setEmailOrPrn(String emailOrPrn) {
        this.emailOrPrn = emailOrPrn;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    @Override
    public String toString() {
        return "LoginRequest{" +
                "emailOrPrn='" + emailOrPrn + '\'' +
                ", password='[PROTECTED]'" +
                ", role='" + role + '\'' +
                '}';
    }
} 