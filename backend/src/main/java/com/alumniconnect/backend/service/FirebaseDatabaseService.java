package com.alumniconnect.backend.service;

import com.alumniconnect.backend.model.User;
import com.google.firebase.database.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutionException;

@Service
public class FirebaseDatabaseService {

    private final DatabaseReference database;

    @Autowired
    public FirebaseDatabaseService(DatabaseReference database) {
        this.database = database;
    }

    public CompletableFuture<User> saveUser(User user) {
        CompletableFuture<User> future = new CompletableFuture<>();
        
        // Save user data to Firebase Realtime Database
        DatabaseReference userRef = database.child("users").child(user.getUid());
        userRef.setValue(user, new DatabaseReference.CompletionListener() {
            @Override
            public void onComplete(DatabaseError error, DatabaseReference ref) {
                if (error != null) {
                    future.completeExceptionally(new RuntimeException("Failed to save user: " + error.getMessage()));
                } else {
                    future.complete(user);
                }
            }
        });
        
        return future;
    }

    public CompletableFuture<User> getUserByUid(String uid) {
        CompletableFuture<User> future = new CompletableFuture<>();
        
        DatabaseReference userRef = database.child("users").child(uid);
        userRef.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                if (snapshot.exists()) {
                    User user = snapshot.getValue(User.class);
                    future.complete(user);
                } else {
                    future.complete(null);
                }
            }

            @Override
            public void onCancelled(DatabaseError error) {
                future.completeExceptionally(new RuntimeException("Failed to get user: " + error.getMessage()));
            }
        });
        
        return future;
    }

    public CompletableFuture<User> getUserByEmail(String email) {
        CompletableFuture<User> future = new CompletableFuture<>();
        
        DatabaseReference usersRef = database.child("users");
        Query query = usersRef.orderByChild("email").equalTo(email);
        query.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                if (snapshot.exists()) {
                    for (DataSnapshot userSnapshot : snapshot.getChildren()) {
                        User user = userSnapshot.getValue(User.class);
                        future.complete(user);
                        return;
                    }
                }
                future.complete(null);
            }

            @Override
            public void onCancelled(DatabaseError error) {
                future.completeExceptionally(new RuntimeException("Failed to get user by email: " + error.getMessage()));
            }
        });
        
        return future;
    }

    public CompletableFuture<User> getUserByPrn(String prn) {
        CompletableFuture<User> future = new CompletableFuture<>();
        
        DatabaseReference usersRef = database.child("users");
        Query query = usersRef.orderByChild("prn").equalTo(prn);
        query.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                if (snapshot.exists()) {
                    for (DataSnapshot userSnapshot : snapshot.getChildren()) {
                        User user = userSnapshot.getValue(User.class);
                        future.complete(user);
                        return;
                    }
                }
                future.complete(null);
            }

            @Override
            public void onCancelled(DatabaseError error) {
                future.completeExceptionally(new RuntimeException("Failed to get user by PRN: " + error.getMessage()));
            }
        });
        
        return future;
    }

    public CompletableFuture<Boolean> checkEmailExists(String email) {
        CompletableFuture<Boolean> future = new CompletableFuture<>();
        
        DatabaseReference usersRef = database.child("users");
        Query query = usersRef.orderByChild("email").equalTo(email);
        query.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                future.complete(snapshot.exists());
            }

            @Override
            public void onCancelled(DatabaseError error) {
                future.completeExceptionally(new RuntimeException("Failed to check email: " + error.getMessage()));
            }
        });
        
        return future;
    }

    public CompletableFuture<Boolean> checkPrnExists(String prn) {
        CompletableFuture<Boolean> future = new CompletableFuture<>();
        
        DatabaseReference usersRef = database.child("users");
        Query query = usersRef.orderByChild("prn").equalTo(prn);
        query.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                future.complete(snapshot.exists());
            }

            @Override
            public void onCancelled(DatabaseError error) {
                future.completeExceptionally(new RuntimeException("Failed to check PRN: " + error.getMessage()));
            }
        });
        
        return future;
    }
} 