# Quick Setup Instructions

## Prerequisites
- Node.js (v18+)
- MySQL (v8.0+)
- Angular CLI: `npm install -g @angular/cli`

## Step-by-Step Setup

### 1. Database Setup

```bash
# Run the SQL script to create database and tables
mysql -u root -p < database/schema.sql
```

Or open MySQL Workbench and execute `database/schema.sql`

### 2. Backend Setup

```bash
cd backend
npm install

# Create .env file (copy from .env.example or create manually)
# Add your MySQL credentials:
# DB_HOST=localhost
# DB_PORT=3306
# DB_USER=root
# DB_PASSWORD=Yash@8435
# DB_NAME=nexanova_institute
# PORT=3000

# Start backend server
npm run dev
```

Backend runs on: `http://localhost:3000`

### 3. Frontend Setup

```bash
# Open a new terminal
cd frontend
npm install
ng serve
```

Frontend runs on: `http://localhost:4200`

### 4. Access Application

Open browser: `http://localhost:4200`

## Important Notes

1. **Database Password**: Update `.env` file if your MySQL password is different from `Yash@8435`
2. **Port Conflicts**: If ports 3000 or 4200 are in use, change them in `.env` (backend) or use `ng serve --port 4201` (frontend)
3. **MySQL Connection**: Ensure MySQL service is running before starting the backend

## Testing the Setup

1. **Backend Health Check**: `http://localhost:3000/health`
2. **Frontend**: Navigate to `http://localhost:4200` and check the dashboard
3. **API Test**: Use Postman or curl to test endpoints (see README.md for examples)

## Troubleshooting

- **Database connection error**: Check MySQL is running and credentials in `.env` are correct
- **CORS errors**: Ensure backend is running on port 3000
- **Angular CLI not found**: Run `npm install -g @angular/cli`
- **Module not found**: Run `npm install` in both backend and frontend directories

