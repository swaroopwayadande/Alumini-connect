# Firebase Authentication Setup Guide

## Issue: "No IdP configuration found corresponding to the provided identifier (CONFIGURATION_NOT_FOUND)"

This error occurs when Firebase Authentication is not properly configured in your Firebase project. Follow these steps to fix it:

## Step 1: Enable Firebase Authentication

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `alumni-connect-af0d9`
3. In the left sidebar, click on **Authentication**
4. Click on **Get started** if you haven't set up Authentication yet

## Step 2: Enable Email/Password Authentication

1. In the Authentication section, click on the **Sign-in method** tab
2. Click on **Email/Password** from the list of providers
3. Toggle the **Enable** switch to turn it on
4. Optionally, enable **Email link (passwordless sign-in)** if you want
5. Click **Save**

## Step 3: Verify Service Account Permissions

1. In the Firebase Console, go to **Project Settings** (gear icon)
2. Click on the **Service accounts** tab
3. Make sure your service account has the following roles:
   - Firebase Admin SDK Administrator Service Agent
   - Service Account Token Creator

## Step 4: Test the Configuration

After completing the above steps, restart your backend server and test the registration:

```bash
# Restart the backend
cd backend
mvn spring-boot:run

# Test Firebase connection
curl http://localhost:8080/api/auth/test-firebase
```

## Step 5: Alternative Solution - Use Custom Authentication

If you continue to have issues with Firebase Authentication, you can implement a custom authentication system using only the Firebase Realtime Database. Here's how to modify the code:

### Option A: Remove Firebase Auth Dependency

1. Modify `AuthService.java` to skip Firebase Auth user creation
2. Generate UIDs manually or use email as the identifier
3. Store all user data in Firebase Realtime Database only

### Option B: Use Firebase Auth with Proper Error Handling

The current implementation should work once Firebase Authentication is properly enabled.

## Common Issues and Solutions

### Issue 1: Service Account Key Issues
- Make sure `serviceAccountKey.json` is in the correct location: `backend/src/main/resources/`
- Verify the service account has the correct permissions

### Issue 2: Firebase Project Configuration
- Ensure you're using the correct Firebase project ID
- Verify the database URL is correct in `FirebaseConfig.java`

### Issue 3: CORS Issues
- The current CORS configuration should handle this, but verify if needed

## Testing the Fix

1. Start the backend: `cd backend && mvn spring-boot:run`
2. Start the frontend: `cd frontend && npm start`
3. Try to register a new user
4. Check the backend console for detailed error messages

## Debug Information

The updated `AuthService.java` now includes detailed logging that will help identify the exact issue:

- Firebase Auth exceptions with error codes
- Detailed error messages for different failure scenarios
- Console output for successful operations

If you still encounter issues after following these steps, check the backend console logs for the specific error messages that will help identify the root cause. 