@echo off
REM Quick Fix Script for Real Estate Platform (Windows)
REM This script cleans and rebuilds the project with proper configurations

echo ================================================
echo Real Estate Platform - Quick Fix Script
echo ================================================
echo.

REM Step 1: Clean Maven repository
echo Step 1/5: Cleaning Lombok from Maven repository...
rmdir /s /q "%USERPROFILE%\.m2\repository\org\projectlombok\lombok" 2>nul
echo [OK] Lombok cache cleared
echo.

REM Step 2: Clean project
echo Step 2/5: Cleaning project build artifacts...
call mvn clean
if errorlevel 1 (
    echo [ERROR] Project clean failed
    pause
    exit /b 1
)
echo [OK] Project cleaned
echo.

REM Step 3: Update dependencies
echo Step 3/5: Updating Maven dependencies...
call mvn dependency:resolve -U
if errorlevel 1 (
    echo [ERROR] Dependency update failed
    pause
    exit /b 1
)
echo [OK] Dependencies updated
echo.

REM Step 4: Compile project
echo Step 4/5: Compiling project...
call mvn compile
if errorlevel 1 (
    echo [ERROR] Compilation failed - check errors above
    pause
    exit /b 1
)
echo [OK] Compilation successful
echo.

REM Step 5: Package application
echo Step 5/5: Building final package...
call mvn package -DskipTests
if errorlevel 1 (
    echo [ERROR] Package build failed - check errors above
    pause
    exit /b 1
)
echo [OK] Package built successfully
echo.

echo ================================================
echo [SUCCESS] All steps completed successfully!
echo ================================================
echo.
echo To run the application:
echo   mvn spring-boot:run
echo.
echo Or run the JAR file:
echo   java -jar target\real-estate-platform-1.0.0-SNAPSHOT.jar
echo.
echo Then open: http://localhost:8080
echo ================================================
echo.
pause
