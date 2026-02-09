# Troubleshooting Guide

## Common Issues and Solutions

### 0. Lombok TypeTag Error (ExceptionInInitializerError)

**Error:**
```
java: java.lang.ExceptionInInitializerError
com.sun.tools.javac.code.TypeTag :: UNKNOWN
```

**Cause:** This error occurs when using an old version of Lombok with Java 17.

**Solution:**

The `pom.xml` has been updated with Lombok 1.18.30 which is compatible with Java 17. Follow these steps:

1. **Clean Maven cache:**
```bash
# Delete the Lombok cache
rm -rf ~/.m2/repository/org/projectlombok/lombok

# On Windows:
rmdir /s %USERPROFILE%\.m2\repository\org\projectlombok\lombok
```

2. **Reload Maven dependencies:**

**In IntelliJ IDEA:**
- Right-click on `pom.xml`
- Click "Maven" → "Reload project"
- Or click the Maven refresh icon in the Maven tool window

**In Eclipse:**
- Right-click on project
- "Maven" → "Update Project"
- Check "Force Update of Snapshots/Releases"

**In Command Line:**
```bash
mvn clean install -U
```

3. **Restart your IDE**

4. **If still not working, reinstall Lombok plugin:**

**IntelliJ IDEA:**
- File → Settings → Plugins
- Uninstall Lombok plugin
- Restart IDE
- Reinstall Lombok plugin
- Restart IDE again

5. **Verify Lombok is working:**
```bash
mvn clean compile
```

If you see no errors, Lombok is working correctly.

### 1. JVM Target Version Error

**Error:** 
```
java: Cannot compile module 'real-estate-platform' configured for JVM target 5: 
the specified fallback SDK version 17 does not support the required jvm target 5.
```

**Solution:**

The updated `pom.xml` now includes proper Java 17 configuration. If you still face this issue:

**For IntelliJ IDEA:**

1. Open `File` → `Project Structure` (Ctrl+Alt+Shift+S)
2. Under `Project Settings` → `Project`:
   - Set `SDK` to Java 17
   - Set `Language level` to 17
3. Under `Project Settings` → `Modules`:
   - Select your module
   - Set `Language level` to 17
4. Go to `File` → `Settings` → `Build, Execution, Deployment` → `Compiler` → `Java Compiler`
   - Set `Project bytecode version` to 17
   - For the module, set `Target bytecode version` to 17
5. Click `Apply` and `OK`
6. Clean and rebuild: `Build` → `Rebuild Project`

**For Eclipse:**

1. Right-click on project → `Properties`
2. Go to `Java Compiler`
3. Set `Compiler compliance level` to 17
4. Click `Apply and Close`
5. Clean project: `Project` → `Clean`

**For Command Line (Maven):**

```bash
# Clean and rebuild
mvn clean install

# If still issues, try:
mvn clean install -U

# Force update
mvn clean compile -U
```

### 2. PostgreSQL Connection Error

**Error:**
```
Connection to localhost:5432 refused
```

**Solution:**

1. Make sure PostgreSQL is installed and running:
```bash
# Check if PostgreSQL is running
sudo systemctl status postgresql

# Start PostgreSQL if not running
sudo systemctl start postgresql

# Enable PostgreSQL to start on boot
sudo systemctl enable postgresql
```

2. Create the database:
```bash
# Login to PostgreSQL
sudo -u postgres psql

# Create database
CREATE DATABASE real_estate_db;

# Create user (if needed)
CREATE USER your_username WITH PASSWORD 'your_password';

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE real_estate_db TO your_username;

# Exit
\q
```

3. Update `application.properties` with correct credentials:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/real_estate_db
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 3. Port Already in Use

**Error:**
```
Port 8080 is already in use
```

**Solution:**

**Option 1:** Change the port in `application.properties`:
```properties
server.port=8081
```

**Option 2:** Kill the process using port 8080:

**Windows:**
```cmd
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

**Linux/Mac:**
```bash
lsof -i :8080
kill -9 <PID>
```

### 4. Lombok Not Working

**Error:**
```
Cannot resolve method 'get...' or 'set...'
```

**Solution:**

**For IntelliJ IDEA:**

1. Install Lombok Plugin:
   - `File` → `Settings` → `Plugins`
   - Search for "Lombok"
   - Install and restart IDE

2. Enable Annotation Processing:
   - `File` → `Settings` → `Build, Execution, Deployment` → `Compiler` → `Annotation Processors`
   - Check "Enable annotation processing"
   - Click `Apply` and `OK`

**For Eclipse:**

1. Download `lombok.jar` from https://projectlombok.org/download
2. Run it: `java -jar lombok.jar`
3. Select your Eclipse installation
4. Click "Install/Update"
5. Restart Eclipse

### 5. CORS Issues

**Error:**
```
Access to fetch at 'http://localhost:8080/api/...' from origin 'http://...' 
has been blocked by CORS policy
```

**Solution:**

The controllers already have `@CrossOrigin(origins = "*")`. If you still face issues, create a global CORS configuration:

Create `src/main/java/com/realestate/platform/config/CorsConfig.java`:

```java
package com.realestate.platform.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

@Configuration
public class CorsConfig {

    @Bean
    public CorsFilter corsFilter() {
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowCredentials(true);
        config.addAllowedOriginPattern("*");
        config.addAllowedHeader("*");
        config.addAllowedMethod("*");
        source.registerCorsConfiguration("/**", config);
        return new CorsFilter(source);
    }
}
```

### 6. Frontend Not Loading

**Issue:** Opening http://localhost:8080 shows empty page or 404

**Solution:**

1. Make sure all frontend files are in `src/main/resources/static/`:
   - index.html
   - style.css
   - script.js

2. Check browser console (F12) for errors

3. Try clearing browser cache (Ctrl+Shift+R)

4. Make sure the application is running on port 8080

### 7. Database Tables Not Created

**Issue:** Tables not appearing in PostgreSQL

**Solution:**

1. Check `application.properties`:
```properties
spring.jpa.hibernate.ddl-auto=update
```

2. Change to `create` for first run (WARNING: this will drop existing tables):
```properties
spring.jpa.hibernate.ddl-auto=create
```

3. After first run, change back to `update`

4. Manually create tables using the SQL script:
```bash
psql -U postgres -d real_estate_db -f database.sql
```

### 8. Maven Build Fails

**Error:**
```
Failed to execute goal org.apache.maven.plugins:maven-compiler-plugin
```

**Solution:**

1. Update Maven:
```bash
mvn -version
# Make sure you have Maven 3.6+
```

2. Clear Maven cache:
```bash
mvn dependency:purge-local-repository
mvn clean install
```

3. Delete `.m2/repository` folder and rebuild:
```bash
# Linux/Mac
rm -rf ~/.m2/repository

# Windows
rmdir /s %USERPROFILE%\.m2\repository

# Then rebuild
mvn clean install
```

### 9. JSON Parsing Errors

**Error:**
```
HttpMessageNotReadableException: JSON parse error
```

**Solution:**

1. Make sure you're sending correct JSON format in Postman
2. Set header: `Content-Type: application/json`
3. Check for:
   - Missing required fields
   - Wrong data types
   - Invalid enum values (HOUSE, APARTMENT, etc. must be uppercase)

### 10. Verification Steps

After fixing issues, verify the setup:

```bash
# 1. Check Java version
java -version
# Should show Java 17

# 2. Check Maven version
mvn -version
# Should show Maven 3.6+

# 3. Check PostgreSQL
psql -U postgres -c "SELECT version();"

# 4. Clean build
mvn clean install

# 5. Run application
mvn spring-boot:run

# 6. Test API
curl http://localhost:8080/api/agencies

# 7. Open browser
# Navigate to http://localhost:8080
```

## Quick Start Checklist

- [ ] Java 17 installed and configured
- [ ] Maven 3.6+ installed
- [ ] PostgreSQL installed and running
- [ ] Database `real_estate_db` created
- [ ] `application.properties` configured with correct credentials
- [ ] Project built successfully (`mvn clean install`)
- [ ] Application running (`mvn spring-boot:run`)
- [ ] Frontend accessible at http://localhost:8080
- [ ] API endpoints responding at http://localhost:8080/api/...

## Getting Help

If you still face issues:

1. Check Spring Boot logs in console
2. Check PostgreSQL logs
3. Enable debug logging in `application.properties`:
   ```properties
   logging.level.org.springframework=DEBUG
   logging.level.com.realestate.platform=DEBUG
   ```
4. Check browser console (F12) for JavaScript errors

## Useful Commands

```bash
# Restart PostgreSQL
sudo systemctl restart postgresql

# View PostgreSQL logs
sudo tail -f /var/log/postgresql/postgresql-*.log

# Access PostgreSQL database
psql -U postgres -d real_estate_db

# List all tables
\dt

# View table structure
\d properties

# Maven commands
mvn clean                  # Clean build artifacts
mvn compile               # Compile only
mvn test                  # Run tests
mvn package              # Create JAR
mvn spring-boot:run      # Run application
```
