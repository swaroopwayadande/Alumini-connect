package com.alumniconnect.backend.controller;

import com.alumniconnect.backend.model.Job;
import com.alumniconnect.backend.model.Event;
import com.alumniconnect.backend.model.News;
import com.alumniconnect.backend.model.User;
import com.alumniconnect.backend.service.AdminFirebaseService;
import com.alumniconnect.backend.dto.AdminLoginRequest;
import com.alumniconnect.backend.dto.AdminAuthResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.concurrent.CompletableFuture;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private AdminFirebaseService adminFirebaseService;

    // ==================== ADMIN AUTHENTICATION ====================
    
    @PostMapping("/login")
    public CompletableFuture<ResponseEntity<AdminAuthResponse>> adminLogin(@RequestBody AdminLoginRequest loginRequest) {
        return adminFirebaseService.authenticateAdmin(loginRequest)
            .thenApply(response -> {
                if (response.isSuccess()) {
                    return ResponseEntity.ok(response);
                } else {
                    return ResponseEntity.badRequest().body(response);
                }
            })
            .exceptionally(throwable -> ResponseEntity.internalServerError().build());
    }

    // ==================== DASHBOARD STATS ====================
    
    @GetMapping("/dashboard/stats")
    public CompletableFuture<ResponseEntity<AdminFirebaseService.DashboardStats>> getDashboardStats() {
        return adminFirebaseService.getDashboardStats()
            .thenApply(stats -> ResponseEntity.ok(stats))
            .exceptionally(throwable -> ResponseEntity.internalServerError().build());
    }

    // ==================== JOBS MANAGEMENT ====================
    
    @PostMapping("/jobs")
    public CompletableFuture<ResponseEntity<Job>> createJob(@RequestBody Job job) {
        return adminFirebaseService.saveJob(job)
            .thenApply(savedJob -> ResponseEntity.ok(savedJob))
            .exceptionally(throwable -> ResponseEntity.internalServerError().build());
    }

    @GetMapping("/jobs")
    public CompletableFuture<ResponseEntity<List<Job>>> getAllJobs() {
        return adminFirebaseService.getAllJobs()
            .thenApply(jobs -> ResponseEntity.ok(jobs))
            .exceptionally(throwable -> ResponseEntity.internalServerError().build());
    }

    @GetMapping("/jobs/{jobId}")
    public CompletableFuture<ResponseEntity<Job>> getJobById(@PathVariable String jobId) {
        return adminFirebaseService.getJobById(jobId)
            .thenApply(job -> {
                if (job != null) {
                    return ResponseEntity.ok(job);
                } else {
                    return ResponseEntity.notFound().build();
                }
            });
    }

    @PutMapping("/jobs/{jobId}")
    public CompletableFuture<ResponseEntity<Job>> updateJob(@PathVariable String jobId, @RequestBody Job job) {
        job.setId(jobId);
        return adminFirebaseService.saveJob(job)
            .thenApply(updatedJob -> ResponseEntity.ok(updatedJob));
    }

    @DeleteMapping("/jobs/{jobId}")
    public CompletableFuture<ResponseEntity<Boolean>> deleteJob(@PathVariable String jobId) {
        return adminFirebaseService.deleteJob(jobId)
            .thenApply(result -> ResponseEntity.ok(result));
    }

    // ==================== EVENTS MANAGEMENT ====================
    
    @PostMapping("/events")
    public CompletableFuture<ResponseEntity<Event>> createEvent(@RequestBody Event event) {
        return adminFirebaseService.saveEvent(event)
            .thenApply(savedEvent -> ResponseEntity.ok(savedEvent));
    }

    @GetMapping("/events")
    public CompletableFuture<ResponseEntity<List<Event>>> getAllEvents() {
        return adminFirebaseService.getAllEvents()
            .thenApply(events -> ResponseEntity.ok(events));
    }

    @GetMapping("/events/{eventId}")
    public CompletableFuture<ResponseEntity<Event>> getEventById(@PathVariable String eventId) {
        return adminFirebaseService.getEventById(eventId)
            .thenApply(event -> {
                if (event != null) {
                    return ResponseEntity.ok(event);
                } else {
                    return ResponseEntity.notFound().build();
                }
            });
    }

    @PutMapping("/events/{eventId}")
    public CompletableFuture<ResponseEntity<Event>> updateEvent(@PathVariable String eventId, @RequestBody Event event) {
        event.setId(eventId);
        return adminFirebaseService.saveEvent(event)
            .thenApply(updatedEvent -> ResponseEntity.ok(updatedEvent));
    }

    @DeleteMapping("/events/{eventId}")
    public CompletableFuture<ResponseEntity<Boolean>> deleteEvent(@PathVariable String eventId) {
        return adminFirebaseService.deleteEvent(eventId)
            .thenApply(result -> ResponseEntity.ok(result));
    }

    // ==================== NEWS MANAGEMENT ====================
    
    @PostMapping("/news")
    public CompletableFuture<ResponseEntity<News>> createNews(@RequestBody News news) {
        return adminFirebaseService.saveNews(news)
            .thenApply(savedNews -> ResponseEntity.ok(savedNews));
    }

    @GetMapping("/news")
    public CompletableFuture<ResponseEntity<List<News>>> getAllNews() {
        return adminFirebaseService.getAllNews()
            .thenApply(newsList -> ResponseEntity.ok(newsList));
    }

    @GetMapping("/news/{newsId}")
    public CompletableFuture<ResponseEntity<News>> getNewsById(@PathVariable String newsId) {
        return adminFirebaseService.getNewsById(newsId)
            .thenApply(news -> {
                if (news != null) {
                    return ResponseEntity.ok(news);
                } else {
                    return ResponseEntity.notFound().build();
                }
            });
    }

    @PutMapping("/news/{newsId}")
    public CompletableFuture<ResponseEntity<News>> updateNews(@PathVariable String newsId, @RequestBody News news) {
        news.setId(newsId);
        return adminFirebaseService.saveNews(news)
            .thenApply(updatedNews -> ResponseEntity.ok(updatedNews));
    }

    @DeleteMapping("/news/{newsId}")
    public CompletableFuture<ResponseEntity<Boolean>> deleteNews(@PathVariable String newsId) {
        return adminFirebaseService.deleteNews(newsId)
            .thenApply(result -> ResponseEntity.ok(result));
    }

    // ==================== USERS MANAGEMENT ====================
    
    @GetMapping("/users")
    public CompletableFuture<ResponseEntity<List<User>>> getAllUsers() {
        return adminFirebaseService.getAllUsers()
            .thenApply(users -> ResponseEntity.ok(users))
            .exceptionally(throwable -> ResponseEntity.internalServerError().build());
    }

    @PutMapping("/users/{uid}")
    public CompletableFuture<ResponseEntity<User>> updateUser(@PathVariable String uid, @RequestBody User user) {
        user.setUid(uid);
        return adminFirebaseService.updateUser(user)
            .thenApply(updatedUser -> ResponseEntity.ok(updatedUser))
            .exceptionally(throwable -> ResponseEntity.internalServerError().build());
    }

    @DeleteMapping("/users/{uid}")
    public CompletableFuture<ResponseEntity<Boolean>> deleteUser(@PathVariable String uid) {
        return adminFirebaseService.deleteUser(uid)
            .thenApply(result -> ResponseEntity.ok(result))
            .exceptionally(throwable -> ResponseEntity.internalServerError().build());
    }
} 