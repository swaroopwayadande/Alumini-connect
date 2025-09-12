package com.alumniconnect.backend.dto;

import com.alumniconnect.backend.model.Admin;

public class AdminAuthResponse {
    
    private boolean success;
    private String message;
    private String token;
    private Admin admin;
    
    // Default constructor
    public AdminAuthResponse() {}
    
    // Constructor with fields
    public AdminAuthResponse(boolean success, String message) {
        this.success = success;
        this.message = message;
    }
    
    // Constructor with all fields
    public AdminAuthResponse(boolean success, String message, String token, Admin admin) {
        this.success = success;
        this.message = message;
        this.token = token;
        this.admin = admin;
    }
    
    // Getters and Setters
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public String getToken() {
        return token;
    }
    
    public void setToken(String token) {
        this.token = token;
    }
    
    public Admin getAdmin() {
        return admin;
    }
    
    public void setAdmin(Admin admin) {
        this.admin = admin;
    }
    
    @Override
    public String toString() {
        return "AdminAuthResponse{" +
                "success=" + success +
                ", message='" + message + '\'' +
                ", token='" + (token != null ? "[HIDDEN]" : "null") + '\'' +
                ", admin=" + admin +
                '}';
    }
} 