# Backend Startup Guide

## Quick Start for Real Firebase Data

To see real Firebase data in the admin dashboard instead of dummy data, follow these steps:

### 1. Start the Backend Server

Open a new terminal and run:

```bash
# Navigate to backend directory
cd backend

# Start the Spring Boot application
.\mvnw.cmd spring-boot:run
```

**Expected Output:**
```
[INFO] Scanning for projects...
[INFO] 
[INFO] ---------------< com.alumniconnect:backend >----------------
[INFO] Building backend 0.0.1-SNAPSHOT
[INFO] --------------------------------[ jar ]---------------------------------
[INFO] 
[INFO] >>> spring-boot-maven-plugin:3.2.0:run (default-cli) > test-compile @ backend >>>
[INFO] 
[INFO] --- maven-compiler-plugin:3.11.0:test-compile (default-cli) @ backend ---
[INFO] No sources to compile
[INFO] 
[INFO] <<< spring-boot-maven-plugin:3.0.4:run (default-cli) < test-compile @ backend <<<
[INFO] 
[INFO] 
[INFO] >>> spring-boot-maven-plugin:3.2.0:run (default-cli) > compile @ backend >>>
[INFO] 
[INFO] --- maven-compiler-plugin:3.11.0:compile (default-cli) @ backend ---
[INFO] Changes detected - recompiling the module!
[INFO] Compiling 15 source files to C:\Users\akash\OneDrive\Desktop\alumni-connect\backend\target\classes
[INFO] 
[INFO] <<< spring-boot-maven-plugin:3.2.0:run (default-cli) < compile @ backend <<<
[INFO] 
[INFO] 
[INFO] >>> spring-boot-maven-plugin:3.2.0:run (default-cli) > start @ backend >>>
[INFO] Attaching agents: []
[INFO] 
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::                (v3.2.0)

2024-01-XX XX:XX:XX.XXX  INFO 12345 --- [           main] c.a.b.BackendApplication                 : Starting BackendApplication using Java 17
2024-01-XX XX:XX:XX.XXX  INFO 12345 --- [           main] c.a.b.BackendApplication                 : No active profile set, falling back to 1 default profile: "default"
2024-01-XX XX:XX:XX.XXX  INFO 12345 --- [           main] o.s.b.w.embedded.tomcat.TomcatWebServer  : Tomcat started on port(s): 8080 (http) with context path ''
2024-01-XX XX:XX:XX.XXX  INFO 12345 --- [           main] c.a.b.BackendApplication                 : Started BackendApplication in X.XXX seconds (JVM running for X.XXX)
```

### 2. Verify Backend is Running

Test if the backend is accessible:

```bash
# Test the admin endpoint
curl http://localhost:8080/api/admin/test
```

**Expected Output:**
```
"Admin API is running!"
```

### 3. Register Some Users

1. Go to `http://localhost:3000/signup`
2. Register a few students and alumni
3. This will store real data in Firebase

### 4. Access Admin Dashboard

1. Go to `http://localhost:3000/login`
2. Click "Admin Access"
3. Login with: `admin@gmail.com` / `admin@123`
4. You should now see real Firebase data!

### 5. Check the Status Indicator

Look for the status indicator in the admin dashboard header:
- 🟢 **Green dot + "Firebase Connected"** = Real data from Firebase
- 🔴 **Red dot + "Dummy Data"** = Backend not running, showing dummy data

## Troubleshooting

### Backend Won't Start

**Error: "mvnw.cmd not found"**
```bash
# Use the full path
.\mvnw.cmd spring-boot:run
```

**Error: "Port 8080 already in use"**
```bash
# Find and kill the process using port 8080
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

**Error: "Firebase configuration not found"**
- Ensure `serviceAccountKey.json` exists in `backend/src/main/resources/`
- Check Firebase project configuration

### Still Seeing Dummy Data

1. **Check browser console** for API errors
2. **Verify backend is running** on port 8080
3. **Register some users** through signup first
4. **Refresh the admin dashboard** page

### API Errors

Check the browser's Network tab for:
- 404 errors (backend not running)
- 500 errors (Firebase configuration issues)
- CORS errors (frontend/backend port mismatch)

## Expected Behavior

### When Backend is Running:
- ✅ Status shows "Firebase Connected" (green)
- ✅ Statistics show real user counts
- ✅ User table shows actual registered users
- ✅ All CRUD operations work with real data

### When Backend is Not Running:
- ⚠️ Status shows "Dummy Data" (red)
- ⚠️ Warning message appears with instructions
- ⚠️ Statistics show dummy numbers (1,250 users, etc.)
- ⚠️ User table shows sample users

## Quick Commands

```bash
# Start backend (Terminal 1)
cd backend && .\mvnw.cmd spring-boot:run

# Start frontend (Terminal 2)
cd frontend && npm start

# Test backend
curl http://localhost:8080/api/admin/test
```

---

**Note:** The admin dashboard will automatically detect when the backend is available and switch from dummy data to real Firebase data. Just refresh the page after starting the backend! 