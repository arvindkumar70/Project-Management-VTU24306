#!/bin/bash

# O2H Project Management Portal - Automated Setup Script
# This script automates the setup process for Linux/Mac

echo "============================================"
echo "O2H Project Management Portal - Setup"
echo "============================================"
echo ""

# Check if Java is installed
if ! command -v java &> /dev/null
then
    echo "ERROR: Java is not installed. Please install Java 11 or higher."
    exit 1
fi
echo "[OK] Java is installed"

# Check if Maven is installed
if ! command -v mvn &> /dev/null
then
    echo "ERROR: Maven is not installed. Please install Maven."
    exit 1
fi
echo "[OK] Maven is installed"

# Check if MySQL is installed
if ! command -v mysql &> /dev/null
then
    echo "WARNING: MySQL might not be accessible. Please ensure MySQL server is running."
fi
echo ""

echo "============================================"
echo "Step 1: Creating Database"
echo "============================================"

# Create database
mysql -u root -p < src/main/resources/schema.sql
if [ $? -ne 0 ]
then
    echo "ERROR: Could not create database. Please run MySQL and try again."
    exit 1
fi
echo "[OK] Database created successfully"

echo ""
echo "============================================"
echo "Step 2: Building Project"
echo "============================================"

# Build project
mvn clean install
if [ $? -ne 0 ]
then
    echo "ERROR: Maven build failed. Check dependencies."
    exit 1
fi
echo "[OK] Project built successfully"

echo ""
echo "============================================"
echo "Step 3: Starting Application"
echo "============================================"

echo "Starting Spring Boot application..."
echo "The application will be available at: http://localhost:8080/login.html"
echo ""
echo "Demo Credentials:"
echo "Email: admin@o2h.com"
echo "Password: password123"
echo ""

mvn spring-boot:run
