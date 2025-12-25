# Smart Stock Management System (SSM)

## Overview
The Smart Stock Management System is a comprehensive, microservices-based application designed to streamline inventory tracking, sales management, and stock alerting. It leverages a modern technology stack to provide a robust, scalable, and user-friendly experience.

### Key Features
-   **Product Management**: Create, update, and track products with SKU and pricing details.
-   **Stock Tracking**: Real-time stock level monitoring.
-   **Sales Recording**: Record sales transactions and automatically update stock levels.
-   **Alerting System**: Automated alerts for low-stock items.
-   **AI-Powered Insights**: Integrated Python AI service for sales prediction and analysis.
-   **Secure Access**: JWT-based authentication and role-based access control.

## Technology Stack

### Backend
-   **Java 17+ / Spring Boot 3.x**: Core microservices framework.
-   **Spring Cloud Netflix Eureka**: Service discovery.
-   **Spring Cloud Gateway**: API Gateway for routing and cross-cutting concerns.
-   **MySQL**: Relational database for data persistence.
-   **Apache Kafka**: Event streaming for asynchronous communication between services.

### Frontend
-   **Angular 17+**: Modern, reactive web user interface.
-   **TypeScript**: Type-safe development.
-   **RxJS**: Reactive programming for handling async data streams.

### AI Service
-   **Python 3.10+**: Runtime for AI logic.
-   **FastAPI**: High-performance web framework for the AI microservice.
-   **Uvicorn**: ASGI server implementation.

---

## Getting Started (Local Setup)

### Prerequisites
Ensure you have the following installed on your machine:
-   **Java Development Kit (JDK) 17+**: Required for running Spring Boot services.
-   **Maven 3.8+**: Build tool for Java backend.
-   **Node.js 18+ & npm**: Required for Angular Frontend.
-   **Python 3.10+** (with `pip`): Required for the AI Service.
-   **MySQL Server 8.0+**: Primary Database (Port 3306).
-   **Apache Kafka** (Optional): Event streaming. *Currently disabled in code for simpler setup, but required for full architecture features like alerts.*

### Database Setup
1.  Ensure your MySQL server is running.
2.  Create a database named `ssm_database`.
    ```sql
    CREATE DATABASE ssm_database;
    ```
3.  (Optional) You can use the provided `populate_db.sql` script to seed initial data.

---

## Running the Application

Since this is a microservices architecture, services must be started in a specific order.

### 1. Discovery Service (Required First)
This service acts as the registry for all other microservices.
```bash
cd backend/discovery-service
mvn spring-boot:run
```
*Wait until you see "Started DiscoveryServiceApplication" before proceeding.*

### 2. Infrastructure Services
Start these in separate terminals:

**Gateway Service** (Port 8888)
```bash
cd backend/gateway-service
mvn spring-boot:run
```

**Auth Service**
```bash
cd backend/auth-service
mvn spring-boot:run
```

### 3. Business Services
Start these in any order (separate terminals):

**Product Service**
```bash
cd backend/product-service
mvn spring-boot:run
```

**Stock Service**
```bash
cd backend/stock-service
mvn spring-boot:run
```

**Sales Service**
```bash
cd backend/sales-service
mvn spring-boot:run
```

**Alert Service**
```bash
cd backend/alert-service
mvn spring-boot:run
```

### 4. AI Service
Set up and run the Python AI service:
```bash
cd ai-service
# Install dependencies (first time only)
pip install -r requirements.txt
# Run server
uvicorn main:app --port 8000
```

### 5. Frontend
Launch the Angular application:
```bash
cd frontend
# Install dependencies (first time only)
npm install
# Run dev server
npm start
```
Access the application at: [http://localhost:4200](http://localhost:4200)

---

## Access Points
-   **Frontend**: [http://localhost:4200](http://localhost:4200)
-   **API Gateway**: [http://localhost:8888/api](http://localhost:8888/api)
-   **Eureka Dashboard**: [http://localhost:8761](http://localhost:8761)

## Troubleshooting
-   **Connection Refused**: Verify that MySQL (3306) and Kafka (9092) are running.
-   **Services not finding each other**: Ensure Discovery Service started *completely* before others.
-   **Frontend Errors**: Check the browser console (F12) for detailed error messages.
