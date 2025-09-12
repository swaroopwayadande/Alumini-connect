package com.alumniconnect.backend.dto;

import com.alumniconnect.backend.model.User;

public class AuthResponse {
    private String token;
    private User user;
    private String message;
    private boolean success;

    // Default constructor
    public AuthResponse() {}

    // Constructor for success response
    public AuthResponse(String token, User user, String message) {
        this.token = token;
        this.user = user;
        this.message = message;
        this.success = true;
    }

    // Constructor for error response
    public AuthResponse(String message, boolean success) {
        this.message = message;
        this.success = success;
    }

    // Getters and Setters
    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    @Override
    public String toString() {
        return "AuthResponse{" +
                "token='" + (token != null ? "[PROTECTED]" : "null") + '\'' +
                ", user=" + user +
                ", message='" + message + '\'' +
                ", success=" + success +
                '}';
    }
} 