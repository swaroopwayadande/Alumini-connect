package com.alumniconnect.backend.model;

import com.fasterxml.jackson.annotation.JsonProperty;

public class User {
    private String uid;
    private String fullName;
    private String email;
    private String phone;
    private String prn;
    private String degree;
    private String branch;
    private String role; // "student" or "alumni"
    private String status; // "active" or "inactive"
    
    // Student-specific fields
    private Integer year;
    
    // Alumni-specific fields
    private String companyName;
    private String designation;
    private Integer passoutYear;
    
    // Authentication fields
    private String password;
    private String confirmPassword;

    // Default constructor
    public User() {
        this.status = "active"; // Default status
    }

    // Constructor for all fields
    public User(String uid, String fullName, String email, String phone, String prn, 
                String degree, String branch, String role, Integer year, 
                String companyName, String designation, Integer passoutYear) {
        this.uid = uid;
        this.fullName = fullName;
        this.email = email;
        this.phone = phone;
        this.prn = prn;
        this.degree = degree;
        this.branch = branch;
        this.role = role;
        this.year = year;
        this.companyName = companyName;
        this.designation = designation;
        this.passoutYear = passoutYear;
        this.status = "active"; // Default status
    }

    // Getters and Setters
    public String getUid() {
        return uid;
    }

    public void setUid(String uid) {
        this.uid = uid;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getPrn() {
        return prn;
    }

    public void setPrn(String prn) {
        this.prn = prn;
    }

    public String getDegree() {
        return degree;
    }

    public void setDegree(String degree) {
        this.degree = degree;
    }

    public String getBranch() {
        return branch;
    }

    public void setBranch(String branch) {
        this.branch = branch;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public boolean isActive() {
        return "active".equals(this.status);
    }

    public Integer getYear() {
        return year;
    }

    public void setYear(Integer year) {
        this.year = year;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public Integer getPassoutYear() {
        return passoutYear;
    }

    public void setPassoutYear(Integer passoutYear) {
        this.passoutYear = passoutYear;
    }

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    public String getConfirmPassword() {
        return confirmPassword;
    }

    public void setConfirmPassword(String confirmPassword) {
        this.confirmPassword = confirmPassword;
    }

    @Override
    public String toString() {
        return "User{" +
                "uid='" + uid + '\'' +
                ", fullName='" + fullName + '\'' +
                ", email='" + email + '\'' +
                ", phone='" + phone + '\'' +
                ", prn='" + prn + '\'' +
                ", degree='" + degree + '\'' +
                ", branch='" + branch + '\'' +
                ", role='" + role + '\'' +
                ", status='" + status + '\'' +
                ", year=" + year +
                ", companyName='" + companyName + '\'' +
                ", designation='" + designation + '\'' +
                ", passoutYear=" + passoutYear +
                '}';
    }
} 