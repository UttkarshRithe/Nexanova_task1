# System Architecture Documentation

## Overview

The Nexanova Institute Management System is a full-stack web application built with a modern, scalable architecture following industry best practices.

## Architecture Pattern

### Backend: MVC (Model-View-Controller) Pattern

```
┌─────────────┐
│   Routes    │  ← HTTP Request Routing
└──────┬──────┘
       │
┌──────▼──────┐
│ Controllers │  ← Business Logic & Request Handling
└──────┬──────┘
       │
┌──────▼──────┐
│  Services   │  ← Data Access Layer
└──────┬──────┘
       │
┌──────▼──────┐
│  Database   │  ← MySQL Database
└─────────────┘
```

### Frontend: Component-Based Architecture

```
┌─────────────────┐
│   App Module    │  ← Root Module
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐ ┌──▼──────┐
│Routes │ │Services│  ← Routing & API Services
└───┬───┘ └────────┘
    │
┌───▼──────────────┐
│   Components     │  ← UI Components
│  - Dashboard     │
│  - Trainers      │
│  - Subjects      │
│  - Search        │
└──────────────────┘
```

## Backend Architecture

### Folder Structure

```
backend/
├── config/
│   └── database.js          # Database connection pool
├── controllers/
│   ├── trainerController.js # Request handlers for trainers
│   └── subjectController.js # Request handlers for subjects
├── routes/
│   ├── trainerRoutes.js     # Trainer API endpoints
│   └── subjectRoutes.js     # Subject API endpoints
├── services/
│   ├── trainerService.js    # Trainer data operations
│   └── subjectService.js    # Subject data operations
├── .env                     # Environment variables
├── package.json
└── server.js                # Express app entry point
```

### Key Components

#### 1. Server (server.js)
- Express application setup
- Middleware configuration (CORS, body-parser)
- Route registration
- Error handling middleware
- Server initialization

#### 2. Database Configuration (config/database.js)
- MySQL connection pool setup
- Connection pooling for performance
- Environment-based configuration
- Connection testing

#### 3. Controllers
- Handle HTTP requests/responses
- Input validation
- Call service methods
- Return formatted JSON responses
- Error handling

#### 4. Services
- Database query execution
- Business logic
- Data transformation
- Error propagation

#### 5. Routes
- Define API endpoints
- Map routes to controller methods
- HTTP method definitions (GET, POST, DELETE)

## Frontend Architecture

### Folder Structure

```
frontend/src/
├── app/
│   ├── components/
│   │   ├── dashboard/
│   │   ├── trainer/
│   │   │   ├── trainer-list/
│   │   │   ├── trainer-add/
│   │   │   └── trainer-details/
│   │   ├── subject/
│   │   │   ├── subject-list/
│   │   │   ├── subject-add/
│   │   │   └── subject-details/
│   │   └── search/
│   │       └── search-trainers/
│   ├── services/
│   │   ├── trainer.service.ts
│   │   ├── subject.service.ts
│   │   └── notification.service.ts
│   ├── app.module.ts
│   ├── app-routing.module.ts
│   └── app.component.*
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
└── styles.scss
```

### Key Components

#### 1. App Module (app.module.ts)
- Root Angular module
- Imports all required modules
- Declares all components
- Configures providers

#### 2. Routing (app-routing.module.ts)
- Route definitions
- Component mapping
- Navigation configuration

#### 3. Services
- **TrainerService**: API calls for trainer operations
- **SubjectService**: API calls for subject operations
- **NotificationService**: Toast notifications

#### 4. Components
Each component follows the pattern:
- **Component TypeScript**: Logic and data handling
- **Component HTML**: Template and structure
- **Component SCSS**: Styling

## Database Schema

### Entity Relationship Diagram

```
┌─────────────┐         ┌──────────────────────┐         ┌─────────────┐
│  trainers   │         │ trainer_subject_     │         │  subjects   │
│             │         │      mapping         │         │             │
│ - empId (PK)│◄───────►│ - mappingId (PK)     │◄───────►│ - subjectId  │
│ - name      │         │ - empId (FK)         │         │   (PK)      │
│ - email     │         │ - subjectId (FK)     │         │ - subjectName│
│ - phone     │         │ - topics             │         │ - description│
│ - experience│         └──────────────────────┘         └─────────────┘
└─────────────┘
```

### Relationships

1. **Trainers ↔ Subjects**: Many-to-Many
   - One trainer can teach multiple subjects
   - One subject can be taught by multiple trainers
   - Junction table: `trainer_subject_mapping`

2. **Key Constraints**:
   - Foreign keys with CASCADE delete
   - Unique constraint on (empId, subjectId)
   - Unique email per trainer
   - Unique subject name

## API Design

### RESTful Principles

- **Resource-based URLs**: `/trainer`, `/subject`
- **HTTP Methods**: GET, POST, DELETE
- **Status Codes**: 200, 201, 400, 404, 409, 500
- **JSON Responses**: Consistent format

### Response Format

```json
{
  "success": true/false,
  "data": {...} | [...],
  "message": "Optional message",
  "count": "Optional count"
}
```

### Error Handling

- **400 Bad Request**: Validation errors
- **404 Not Found**: Resource not found
- **409 Conflict**: Duplicate entry
- **500 Internal Server Error**: Server errors

## Security Considerations

### Current Implementation

1. **SQL Injection Prevention**:
   - Prepared statements via mysql2
   - Parameterized queries

2. **Environment Variables**:
   - Sensitive data in `.env` file
   - Not committed to version control

3. **CORS Configuration**:
   - Configured for development
   - Should be restricted in production

### Future Enhancements

1. **Authentication**: JWT tokens
2. **Authorization**: Role-based access control
3. **Input Sanitization**: Additional validation
4. **Rate Limiting**: Prevent abuse
5. **HTTPS**: Encrypted connections

## Performance Optimizations

### Backend

1. **Connection Pooling**: Reuse database connections
2. **Indexed Queries**: Database indexes on frequently queried columns
3. **Efficient Queries**: JOIN operations for related data

### Frontend

1. **Lazy Loading**: Ready for route-based code splitting
2. **OnPush Change Detection**: Can be implemented for better performance
3. **Optimized Rendering**: *ngIf for conditional rendering

## Scalability Considerations

### Horizontal Scaling

- **Stateless Backend**: No session storage, can scale horizontally
- **Database Connection Pooling**: Handles multiple instances
- **Load Balancer Ready**: Can be placed behind a load balancer

### Vertical Scaling

- **Connection Pool Size**: Configurable based on server capacity
- **Query Optimization**: Indexes and efficient queries
- **Caching**: Can add Redis for frequently accessed data

## Testing Strategy

### Recommended Testing Approach

1. **Unit Tests**:
   - Service methods
   - Controller logic
   - Component logic

2. **Integration Tests**:
   - API endpoints
   - Database operations
   - Component integration

3. **E2E Tests**:
   - User workflows
   - Complete feature testing

## Deployment Considerations

### Environment Configuration

- **Development**: Local MySQL, development ports
- **Production**: 
  - Environment-specific `.env` files
  - Production database
  - HTTPS configuration
  - Error logging and monitoring

### Build Process

1. **Backend**: `npm start` (production mode)
2. **Frontend**: `ng build --configuration production`
3. **Database**: Migration scripts for schema updates

## Code Quality

### Standards Followed

1. **Consistent Naming**:
   - camelCase for variables/functions
   - PascalCase for classes/components
   - kebab-case for files

2. **Code Organization**:
   - Separation of concerns
   - Single responsibility principle
   - DRY (Don't Repeat Yourself)

3. **Error Handling**:
   - Try-catch blocks
   - Meaningful error messages
   - Proper error propagation

## Future Enhancements

### Backend

1. **Authentication & Authorization**
2. **API Versioning**
3. **Request Validation Middleware**
4. **Logging System**
5. **Unit & Integration Tests**

### Frontend

1. **State Management** (NgRx)
2. **Lazy Loading Modules**
3. **Progressive Web App (PWA)**
4. **Internationalization (i18n)**
5. **Unit & E2E Tests**

### Database

1. **Audit Tables**
2. **Soft Deletes**
3. **Database Migrations**
4. **Backup Strategy**

---

**Architecture Version**: 1.0
**Last Updated**: 2024

