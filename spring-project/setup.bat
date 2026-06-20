@echo off
REM O2H Project Management Portal - Automated Setup Script
REM This script automates the setup process for Windows

echo ============================================
echo O2H Project Management Portal - Setup
echo ============================================
echo.

REM Check if Java is installed
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Java is not installed. Please install Java 11 or higher.
    pause
    exit /b 1
)
echo [OK] Java is installed

REM Check if Maven is installed
mvn --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Maven is not installed. Please install Maven.
    pause
    exit /b 1
)
echo [OK] Maven is installed

REM Check if MySQL is installed
mysql --version >nul 2>&1
if %errorlevel% neq 0 (
    echo WARNING: MySQL might not be accessible from command line
    echo Please ensure MySQL server is running
)
echo.

echo ============================================
echo Step 1: Creating Database
echo ============================================

REM Create database
mysql -u root < schema_setup.sql
if %errorlevel% neq 0 (
    echo ERROR: Could not create database. Please run MySQL and try again.
    pause
    exit /b 1
)
echo [OK] Database created successfully

echo.
echo ============================================
echo Step 2: Building Project
echo ============================================

REM Build project
mvn clean install
if %errorlevel% neq 0 (
    echo ERROR: Maven build failed. Check dependencies.
    pause
    exit /b 1
)
echo [OK] Project built successfully

echo.
echo ============================================
echo Step 3: Starting Application
echo ============================================

echo Starting Spring Boot application...
echo The application will be available at: http://localhost:8080/login.html
echo.
echo Demo Credentials:
echo Email: admin@o2h.com
echo Password: password123
echo.

mvn spring-boot:run

pause
