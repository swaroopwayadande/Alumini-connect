package com.alumniconnect.backend.service;

import com.alumniconnect.backend.model.Job;
import com.alumniconnect.backend.model.Event;
import com.alumniconnect.backend.model.News;
import com.alumniconnect.backend.model.User;
import com.alumniconnect.backend.model.Admin;
import com.alumniconnect.backend.dto.AdminLoginRequest;
import com.alumniconnect.backend.dto.AdminAuthResponse;
import com.google.firebase.database.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CompletableFuture;
import java.util.UUID;

@Service
public class AdminFirebaseService {

    private final DatabaseReference database;

    @Autowired
    public AdminFirebaseService(DatabaseReference database) {
        this.database = database;
    }

    // ==================== ADMIN AUTHENTICATION ====================
    
    public CompletableFuture<AdminAuthResponse> authenticateAdmin(AdminLoginRequest loginRequest) {
        CompletableFuture<AdminAuthResponse> future = new CompletableFuture<>();
        
        // For now, implement a simple admin authentication
        // In production, this should use Firebase Auth or a secure authentication system
        if ("admin@gmail.com".equals(loginRequest.getUsername()) && 
            "admin@123".equals(loginRequest.getPassword())) {
            
            // Create admin object
            Admin admin = new Admin();
            admin.setUid("admin-001");
            admin.setUsername(loginRequest.getUsername());
            admin.setFullName("System Administrator");
            admin.setEmail(loginRequest.getUsername());
            admin.setRole("admin");
            admin.setActive(true);
            
            // Generate a simple token (in production, use JWT or Firebase Auth token)
            String token = "admin-token-" + UUID.randomUUID().toString();
            
            AdminAuthResponse response = new AdminAuthResponse(true, "Login successful", token, admin);
            future.complete(response);
        } else {
            AdminAuthResponse response = new AdminAuthResponse(false, "Invalid credentials");
            future.complete(response);
        }
        
        return future;
    }

    // ==================== JOBS MANAGEMENT ====================
    
    public CompletableFuture<Job> saveJob(Job job) {
        CompletableFuture<Job> future = new CompletableFuture<>();
        
        if (job.getId() == null) {
            job.setId(database.child("jobs").push().getKey());
        }
        job.setUpdatedAt(java.time.LocalDateTime.now().toString());
        
        DatabaseReference jobRef = database.child("jobs").child(job.getId());
        jobRef.setValue(job, new DatabaseReference.CompletionListener() {
            @Override
            public void onComplete(DatabaseError error, DatabaseReference ref) {
                if (error != null) {
                    future.completeExceptionally(new RuntimeException("Failed to save job: " + error.getMessage()));
                } else {
                    future.complete(job);
                }
            }
        });
        
        return future;
    }

    public CompletableFuture<List<Job>> getAllJobs() {
        CompletableFuture<List<Job>> future = new CompletableFuture<>();
        
        DatabaseReference jobsRef = database.child("jobs");
        jobsRef.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                List<Job> jobs = new ArrayList<>();
                for (DataSnapshot jobSnapshot : snapshot.getChildren()) {
                    Job job = jobSnapshot.getValue(Job.class);
                    if (job != null) {
                        jobs.add(job);
                    }
                }
                future.complete(jobs);
            }

            @Override
            public void onCancelled(DatabaseError error) {
                future.completeExceptionally(new RuntimeException("Failed to get jobs: " + error.getMessage()));
            }
        });
        
        return future;
    }

    public CompletableFuture<Job> getJobById(String jobId) {
        CompletableFuture<Job> future = new CompletableFuture<>();
        
        DatabaseReference jobRef = database.child("jobs").child(jobId);
        jobRef.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                if (snapshot.exists()) {
                    Job job = snapshot.getValue(Job.class);
                    future.complete(job);
                } else {
                    future.complete(null);
                }
            }

            @Override
            public void onCancelled(DatabaseError error) {
                future.completeExceptionally(new RuntimeException("Failed to get job: " + error.getMessage()));
            }
        });
        
        return future;
    }

    public CompletableFuture<Boolean> deleteJob(String jobId) {
        CompletableFuture<Boolean> future = new CompletableFuture<>();
        
        DatabaseReference jobRef = database.child("jobs").child(jobId);
        jobRef.removeValue(new DatabaseReference.CompletionListener() {
            @Override
            public void onComplete(DatabaseError error, DatabaseReference ref) {
                if (error != null) {
                    future.completeExceptionally(new RuntimeException("Failed to delete job: " + error.getMessage()));
                } else {
                    future.complete(true);
                }
            }
        });
        
        return future;
    }

    // ==================== EVENTS MANAGEMENT ====================
    
    public CompletableFuture<Event> saveEvent(Event event) {
        CompletableFuture<Event> future = new CompletableFuture<>();
        
        if (event.getId() == null) {
            event.setId(database.child("events").push().getKey());
        }
        event.setUpdatedAt(java.time.LocalDateTime.now().toString());
        
        DatabaseReference eventRef = database.child("events").child(event.getId());
        eventRef.setValue(event, new DatabaseReference.CompletionListener() {
            @Override
            public void onComplete(DatabaseError error, DatabaseReference ref) {
                if (error != null) {
                    future.completeExceptionally(new RuntimeException("Failed to save event: " + error.getMessage()));
                } else {
                    future.complete(event);
                }
            }
        });
        
        return future;
    }

    public CompletableFuture<List<Event>> getAllEvents() {
        CompletableFuture<List<Event>> future = new CompletableFuture<>();
        
        DatabaseReference eventsRef = database.child("events");
        eventsRef.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                List<Event> events = new ArrayList<>();
                for (DataSnapshot eventSnapshot : snapshot.getChildren()) {
                    Event event = eventSnapshot.getValue(Event.class);
                    if (event != null) {
                        events.add(event);
                    }
                }
                future.complete(events);
            }

            @Override
            public void onCancelled(DatabaseError error) {
                future.completeExceptionally(new RuntimeException("Failed to get events: " + error.getMessage()));
            }
        });
        
        return future;
    }

    public CompletableFuture<Event> getEventById(String eventId) {
        CompletableFuture<Event> future = new CompletableFuture<>();
        
        DatabaseReference eventRef = database.child("events").child(eventId);
        eventRef.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                if (snapshot.exists()) {
                    Event event = snapshot.getValue(Event.class);
                    future.complete(event);
                } else {
                    future.complete(null);
                }
            }

            @Override
            public void onCancelled(DatabaseError error) {
                future.completeExceptionally(new RuntimeException("Failed to get event: " + error.getMessage()));
            }
        });
        
        return future;
    }

    public CompletableFuture<Boolean> deleteEvent(String eventId) {
        CompletableFuture<Boolean> future = new CompletableFuture<>();
        
        DatabaseReference eventRef = database.child("events").child(eventId);
        eventRef.removeValue(new DatabaseReference.CompletionListener() {
            @Override
            public void onComplete(DatabaseError error, DatabaseReference ref) {
                if (error != null) {
                    future.completeExceptionally(new RuntimeException("Failed to delete event: " + error.getMessage()));
                } else {
                    future.complete(true);
                }
            }
        });
        
        return future;
    }

    // ==================== NEWS MANAGEMENT ====================
    
    public CompletableFuture<News> saveNews(News news) {
        CompletableFuture<News> future = new CompletableFuture<>();
        
        if (news.getId() == null) {
            news.setId(database.child("news").push().getKey());
        }
        news.setUpdatedAt(java.time.LocalDateTime.now().toString());
        
        DatabaseReference newsRef = database.child("news").child(news.getId());
        newsRef.setValue(news, new DatabaseReference.CompletionListener() {
            @Override
            public void onComplete(DatabaseError error, DatabaseReference ref) {
                if (error != null) {
                    future.completeExceptionally(new RuntimeException("Failed to save news: " + error.getMessage()));
                } else {
                    future.complete(news);
                }
            }
        });
        
        return future;
    }

    public CompletableFuture<List<News>> getAllNews() {
        CompletableFuture<List<News>> future = new CompletableFuture<>();
        
        DatabaseReference newsRef = database.child("news");
        newsRef.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                List<News> newsList = new ArrayList<>();
                for (DataSnapshot newsSnapshot : snapshot.getChildren()) {
                    News news = newsSnapshot.getValue(News.class);
                    if (news != null) {
                        newsList.add(news);
                    }
                }
                future.complete(newsList);
            }

            @Override
            public void onCancelled(DatabaseError error) {
                future.completeExceptionally(new RuntimeException("Failed to get news: " + error.getMessage()));
            }
        });
        
        return future;
    }

    public CompletableFuture<News> getNewsById(String newsId) {
        CompletableFuture<News> future = new CompletableFuture<>();
        
        DatabaseReference newsRef = database.child("news").child(newsId);
        newsRef.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                if (snapshot.exists()) {
                    News news = snapshot.getValue(News.class);
                    future.complete(news);
                } else {
                    future.complete(null);
                }
            }

            @Override
            public void onCancelled(DatabaseError error) {
                future.completeExceptionally(new RuntimeException("Failed to get news: " + error.getMessage()));
            }
        });
        
        return future;
    }

    public CompletableFuture<Boolean> deleteNews(String newsId) {
        CompletableFuture<Boolean> future = new CompletableFuture<>();
        
        DatabaseReference newsRef = database.child("news").child(newsId);
        newsRef.removeValue(new DatabaseReference.CompletionListener() {
            @Override
            public void onComplete(DatabaseError error, DatabaseReference ref) {
                if (error != null) {
                    future.completeExceptionally(new RuntimeException("Failed to delete news: " + error.getMessage()));
                } else {
                    future.complete(true);
                }
            }
        });
        
        return future;
    }

    // ==================== USERS MANAGEMENT ====================
    
    public CompletableFuture<List<User>> getAllUsers() {
        CompletableFuture<List<User>> future = new CompletableFuture<>();
        
        DatabaseReference usersRef = database.child("users");
        usersRef.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                List<User> users = new ArrayList<>();
                for (DataSnapshot userSnapshot : snapshot.getChildren()) {
                    User user = userSnapshot.getValue(User.class);
                    if (user != null) {
                        users.add(user);
                    }
                }
                future.complete(users);
            }

            @Override
            public void onCancelled(DatabaseError error) {
                future.completeExceptionally(new RuntimeException("Failed to get users: " + error.getMessage()));
            }
        });
        
        return future;
    }

    public CompletableFuture<User> updateUser(User user) {
        CompletableFuture<User> future = new CompletableFuture<>();
        
        DatabaseReference userRef = database.child("users").child(user.getUid());
        userRef.setValue(user, new DatabaseReference.CompletionListener() {
            @Override
            public void onComplete(DatabaseError error, DatabaseReference ref) {
                if (error != null) {
                    future.completeExceptionally(new RuntimeException("Failed to update user: " + error.getMessage()));
                } else {
                    future.complete(user);
                }
            }
        });
        
        return future;
    }

    public CompletableFuture<Boolean> deleteUser(String uid) {
        CompletableFuture<Boolean> future = new CompletableFuture<>();
        
        DatabaseReference userRef = database.child("users").child(uid);
        userRef.removeValue(new DatabaseReference.CompletionListener() {
            @Override
            public void onComplete(DatabaseError error, DatabaseReference ref) {
                if (error != null) {
                    future.completeExceptionally(new RuntimeException("Failed to delete user: " + error.getMessage()));
                } else {
                    future.complete(true);
                }
            }
        });
        
        return future;
    }

    // ==================== DASHBOARD STATS ====================
    
    public CompletableFuture<DashboardStats> getDashboardStats() {
        CompletableFuture<DashboardStats> future = new CompletableFuture<>();
        
        CompletableFuture<List<User>> usersFuture = getAllUsers();
        CompletableFuture<List<Job>> jobsFuture = getAllJobs();
        CompletableFuture<List<Event>> eventsFuture = getAllEvents();
        CompletableFuture<List<News>> newsFuture = getAllNews();
        
        CompletableFuture.allOf(usersFuture, jobsFuture, eventsFuture, newsFuture)
            .thenRun(() -> {
                try {
                    List<User> users = usersFuture.get();
                    List<Job> jobs = jobsFuture.get();
                    List<Event> events = eventsFuture.get();
                    List<News> news = newsFuture.get();
                    
                    DashboardStats stats = new DashboardStats();
                    stats.setTotalUsers(users.size());
                    stats.setStudents((int) users.stream().filter(u -> "student".equals(u.getRole())).count());
                    stats.setAlumni((int) users.stream().filter(u -> "alumni".equals(u.getRole())).count());
                    stats.setActiveUsers((int) users.stream().filter(u -> u.isActive()).count());
                    stats.setTotalJobs(jobs.size());
                    stats.setTotalEvents(events.size());
                    stats.setTotalNews(news.size());
                    
                    future.complete(stats);
                } catch (Exception e) {
                    future.completeExceptionally(e);
                }
            })
            .exceptionally(throwable -> {
                future.completeExceptionally(throwable);
                return null;
            });
        
        return future;
    }

    // Inner class for dashboard statistics
    public static class DashboardStats {
        private int totalUsers;
        private int students;
        private int alumni;
        private int activeUsers;
        private int totalJobs;
        private int totalEvents;
        private int totalNews;

        // Getters and Setters
        public int getTotalUsers() { return totalUsers; }
        public void setTotalUsers(int totalUsers) { this.totalUsers = totalUsers; }

        public int getStudents() { return students; }
        public void setStudents(int students) { this.students = students; }

        public int getAlumni() { return alumni; }
        public void setAlumni(int alumni) { this.alumni = alumni; }

        public int getActiveUsers() { return activeUsers; }
        public void setActiveUsers(int activeUsers) { this.activeUsers = activeUsers; }

        public int getTotalJobs() { return totalJobs; }
        public void setTotalJobs(int totalJobs) { this.totalJobs = totalJobs; }

        public int getTotalEvents() { return totalEvents; }
        public void setTotalEvents(int totalEvents) { this.totalEvents = totalEvents; }

        public int getTotalNews() { return totalNews; }
        public void setTotalNews(int totalNews) { this.totalNews = totalNews; }
    }
} 