package com.alumniconnect.backend.config;

import com.alumniconnect.backend.model.Admin;
import com.alumniconnect.backend.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class AdminSetupConfig implements CommandLineRunner {

    @Autowired
    private AdminService adminService;

    @Override
    public void run(String... args) throws Exception {
        // Create default admin if it doesn't exist
        createDefaultAdmin();
    }

    private void createDefaultAdmin() {
        try {
            // Check if admin already exists by trying to get stats
            adminService.getAdminStats();
            System.out.println("Admin setup completed - admin already exists");
        } catch (Exception e) {
            // Create default admin
            Admin defaultAdmin = new Admin(
                "admin",
                "admin@alumniconnect.com",
                "admin123",
                "System Administrator"
            );
            
            adminService.createAdmin(defaultAdmin);
            System.out.println("Default admin created successfully!");
            System.out.println("Username: admin");
            System.out.println("Password: admin123");
            System.out.println("Please change the password after first login!");
        }
    }
} 