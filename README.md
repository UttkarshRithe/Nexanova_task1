# Nexanova Institute Management System

A professional, production-ready full-stack web application for managing trainers, subjects, and their relationships in an institute management system.

## Tech Stack

- **Frontend**: Angular 17 (Component-based architecture)
- **Backend**: Node.js with Express.js
- **Database**: MySQL
- **UI Framework**: Angular Material

## Project Structure

```
Nexanova-Task1/
├── backend/
│   ├── config/
│   │   └── database.js          # MySQL connection configuration
│   ├── controllers/
│   │   ├── trainerController.js # Trainer business logic
│   │   └── subjectController.js # Subject business logic
│   ├── routes/
│   │   ├── trainerRoutes.js     # Trainer API routes
│   │   └── subjectRoutes.js     # Subject API routes
│   ├── services/
│   │   ├── trainerService.js    # Trainer data access layer
│   │   └── subjectService.js    # Subject data access layer
│   ├── .env.example             # Environment variables template
│   ├── package.json
│   └── server.js                # Express server entry point
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/      # Angular components
│   │   │   ├── services/        # Angular services
│   │   │   ├── app.module.ts
│   │   │   └── app-routing.module.ts
│   │   ├── environments/       # Environment configurations
│   │   └── styles.scss
│   ├── angular.json
│   └── package.json
└── database/
    └── schema.sql               # Database schema and sample data
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **MySQL** (v8.0 or higher)
- **Angular CLI** (v17 or higher) - Install globally: `npm install -g @angular/cli`

## Database Setup

### Step 1: Create Database

1. Open MySQL command line or MySQL Workbench
2. Run the schema file to create the database and tables:

```bash
mysql -u root -p < database/schema.sql
```

Or manually execute the SQL file in MySQL Workbench.

The script will:
- Create the `nexanova_institute` database
- Create tables: `trainers`, `subjects`, `trainer_subject_mapping`
- Insert sample data for testing

### Step 2: Verify Database

Verify the database was created successfully:

```sql
USE nexanova_institute;
SHOW TABLES;
SELECT * FROM trainers;
SELECT * FROM subjects;
```

## Backend Setup

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
# Copy the example file
cp .env.example .env
```

Or manually create `.env` with the following content:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=Yash@8435
DB_NAME=nexanova_institute

PORT=3000
NODE_ENV=development
```

**Important**: Update the `DB_PASSWORD` if your MySQL password is different.

### Step 4: Start Backend Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The backend server will start on `http://localhost:3000`

### Step 5: Verify Backend

Test the health endpoint:

```bash
curl http://localhost:3000/health
```

Or open in browser: `http://localhost:3000/health`

## Frontend Setup

### Step 1: Navigate to Frontend Directory

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start Development Server

```bash
ng serve
```

Or:

```bash
npm start
```

The frontend will be available at `http://localhost:4200`

### Step 4: Access the Application

Open your browser and navigate to:

```
http://localhost:4200
```

## API Endpoints

### Trainer Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/trainer` | Get all trainers |
| GET | `/trainer/:id` | Get trainer by ID |
| POST | `/trainer` | Create new trainer |
| DELETE | `/trainer?empId=xxx` | Delete trainer by empId |
| GET | `/trainer/:subject/topic` | Get trainers by subject |

### Subject Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/subject` | Get all subjects |
| GET | `/subject/:id` | Get subject by ID with trainers |
| POST | `/subject` | Create new subject |

### Example API Requests

**Get All Trainers:**
```bash
curl http://localhost:3000/trainer
```

**Get Trainer by ID:**
```bash
curl http://localhost:3000/trainer/1
```

**Create Trainer:**
```bash
curl -X POST http://localhost:3000/trainer \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "phone": "+1-555-0100",
    "experience_years": 5
  }'
```

**Get Trainers by Subject:**
```bash
curl http://localhost:3000/trainer/Mathematics/topic
```

## Features

### Frontend Features

1. **Dashboard**
   - Overview statistics
   - Quick access to common actions

2. **Trainer Management**
   - View all trainers in a table
   - Add new trainer with form validation
   - View trainer details
   - Delete trainer with confirmation

3. **Subject Management**
   - View all subjects
   - Add new subject
   - View subject details with assigned trainers
   - Display topics for each trainer-subject relationship

4. **Search Functionality**
   - Search trainers by subject
   - Display results with trainer information and topics

5. **UI/UX Features**
   - Modern, responsive design
   - Angular Material components
   - Loading indicators
   - Error handling with notifications
   - Form validation
   - Empty states

### Backend Features

1. **RESTful API**
   - Clean route structure
   - Proper HTTP status codes
   - JSON responses

2. **Database Layer**
   - Connection pooling
   - Prepared statements (SQL injection protection)
   - Transaction support

3. **Error Handling**
   - Centralized error middleware
   - Meaningful error messages
   - Input validation

4. **Code Organization**
   - MVC pattern (Controllers, Services, Routes)
   - Separation of concerns
   - Scalable architecture

## Database Schema

### Tables

1. **trainers**
   - `empId` (Primary Key, Auto Increment)
   - `name` (VARCHAR)
   - `email` (VARCHAR, Unique)
   - `phone` (VARCHAR)
   - `experience_years` (INT)
   - `created_at`, `updated_at` (Timestamps)

2. **subjects**
   - `subjectId` (Primary Key, Auto Increment)
   - `subjectName` (VARCHAR, Unique)
   - `description` (TEXT)
   - `created_at`, `updated_at` (Timestamps)

3. **trainer_subject_mapping**
   - `mappingId` (Primary Key, Auto Increment)
   - `empId` (Foreign Key → trainers.empId)
   - `subjectId` (Foreign Key → subjects.subjectId)
   - `topics` (TEXT)
   - Unique constraint on (empId, subjectId)

## Troubleshooting

### Backend Issues

**Database Connection Error:**
- Verify MySQL is running
- Check `.env` file credentials
- Ensure database `nexanova_institute` exists
- Test connection: `mysql -u root -p`

**Port Already in Use:**
- Change `PORT` in `.env` file
- Or kill the process using port 3000

### Frontend Issues

**Angular CLI Not Found:**
```bash
npm install -g @angular/cli
```

**Port 4200 Already in Use:**
```bash
ng serve --port 4201
```

**CORS Errors:**
- Ensure backend CORS is enabled (already configured)
- Verify backend is running on port 3000

### Database Issues

**Table Not Found:**
- Re-run `database/schema.sql`
- Verify database name matches `.env` configuration

**Foreign Key Constraint Errors:**
- Ensure sample data is inserted correctly
- Check that referenced IDs exist

## Development Notes

### Code Quality

- **Backend**: Follows MVC pattern with service layer
- **Frontend**: Component-based architecture with services
- **Error Handling**: Comprehensive error handling at all layers
- **Validation**: Input validation on both frontend and backend

### Security Considerations

- Database credentials in `.env` (not committed to git)
- SQL injection protection via prepared statements
- CORS configured for development
- Input validation on all endpoints

### Future Enhancements

- Authentication and authorization
- Pagination for large datasets
- Advanced search and filtering
- Export functionality
- Audit logging
- Unit and integration tests

## License

This project is created for Nexanova assignment submission.

## Contact

For questions or issues, please refer to the project documentation or contact the development team.

---

**Built with ❤️ using Angular, Node.js, Express, and MySQL**

