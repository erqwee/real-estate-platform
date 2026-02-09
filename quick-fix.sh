#!/bin/bash

# Quick Fix Script for Real Estate Platform
# This script cleans and rebuilds the project with proper configurations

echo "================================================"
echo "Real Estate Platform - Quick Fix Script"
echo "================================================"
echo ""

# Step 1: Clean Maven repository
echo "Step 1/5: Cleaning Lombok from Maven repository..."
rm -rf ~/.m2/repository/org/projectlombok/lombok
echo "✓ Lombok cache cleared"
echo ""

# Step 2: Clean project
echo "Step 2/5: Cleaning project build artifacts..."
mvn clean
echo "✓ Project cleaned"
echo ""

# Step 3: Update dependencies
echo "Step 3/5: Updating Maven dependencies..."
mvn dependency:resolve -U
echo "✓ Dependencies updated"
echo ""

# Step 4: Compile project
echo "Step 4/5: Compiling project..."
mvn compile
if [ $? -eq 0 ]; then
    echo "✓ Compilation successful"
else
    echo "✗ Compilation failed - check errors above"
    exit 1
fi
echo ""

# Step 5: Package application
echo "Step 5/5: Building final package..."
mvn package -DskipTests
if [ $? -eq 0 ]; then
    echo "✓ Package built successfully"
else
    echo "✗ Package build failed - check errors above"
    exit 1
fi
echo ""

echo "================================================"
echo "✓ All steps completed successfully!"
echo "================================================"
echo ""
echo "To run the application:"
echo "  mvn spring-boot:run"
echo ""
echo "Or run the JAR file:"
echo "  java -jar target/real-estate-platform-1.0.0-SNAPSHOT.jar"
echo ""
echo "Then open: http://localhost:8080"
echo "================================================"
