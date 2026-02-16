# MongoDB Setup Guide

## Option 1: Local MongoDB (Recommended for Development)

### Windows Installation

1. **Download MongoDB Community Edition**:
   - Visit: https://www.mongodb.com/try/download/community
   - Download Windows MSI Installer

2. **Run the Installer**:
   - Follow the installation wizard
   - Choose \"Complete\" installation
   - Check \"Install MongoDB as a Service\"
   - MongoDB runs automatically after installation

3. **Verify Installation**:
   \\\powershell
   mongod --version
   \\\

4. **MongoDB Connection**:
   - Local connection string: \mongodb://localhost:27017/portfolio\
   - This is already in \ackend/.env\

---

## Option 2: MongoDB Atlas (Cloud Database)

### Free Tier Setup

1. **Create MongoDB Atlas Account**:
   - Visit: https://www.mongodb.com/cloud/atlas
   - Click \"Start Free\"
   - Sign up with email or GitHub

2. **Create a Cluster**:
   - Choose \"Create\" after signing in
   - Select \"Free Tier\"
   - Choose your cloud provider (AWS, Google Cloud, or Azure)
   - Select a region close to you
   - Click \"Create Deployment\"

3. **Configure Security**:
   - Go to \"Database Access\"
   - Click \"Add New Database User\"
   - Create a username and password (save these!)
   - Click \"Add User\"

4. **Allow Network Access**:
   - Go to \"Network Access\"
   - Click \"Add IP Address\"
   - Select \"Allow Access from Anywhere\" (0.0.0.0/0)
   - Or add your specific IP

5. **Get Connection String**:
   - Click \"Cluster\" > \"Connect\"
   - Choose \"Drivers\" > \"Node.js\"
   - Copy the connection string

6. **Update .env File**:
   - Replace the MONGODB_URI in \ackend/.env\:
   \\\
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
   \\\
   - Replace \username\ and \password\ with your Atlas credentials
   - Replace \cluster\ with your cluster name

---

## Verify MongoDB Connection

### Using MongoDB Compass (GUI)

1. **Download MongoDB Compass**:
   - Visit: https://www.mongodb.com/products/compass

2. **Connect**:
   - Local: \mongodb://localhost:27017\
   - Atlas: \mongodb+srv://username:password@cluster.mongodb.net/portfolio\

3. **Create Database**:
   - Database name: \portfolio\
   - This will be created automatically when data is inserted

### Using Command Line

\\\ash
# Local connection
mongosh

# In MongoDB shell, test the connection
\\\

---

## Sample Data

Once MongoDB is running and connected, add sample data:

### Method 1: Using API (POST requests)

\\\ash
# Add a project
curl -X POST http://localhost:5000/api/projects \\
  -H \"Content-Type: application/json\" \\
  -d '{
    \"title\": \"My First Project\",
    \"description\": \"A great project\",
    \"technologies\": [\"React\", \"Node.js\"],
    \"link\": \"https://example.com\",
    \"github\": \"https://github.com/example\",
    \"featured\": true
  }'

# Add skills
curl -X POST http://localhost:5000/api/skills \\
  -H \"Content-Type: application/json\" \\
  -d '{
    \"category\": \"Frontend\",
    \"skills\": [\"React\", \"Next.js\", \"JavaScript\"],
    \"proficiency\": \"Expert\"
  }'
\\\

### Method 2: Using MongoDB Compass

1. Open Compass
2. Connect to your database
3. Create collections:
   - \projects\
   - \skills\
   - \contacts\

4. Insert documents manually using the UI

### Method 3: Using MongoDB Shell

\\\javascript
// Connect to database
use portfolio

// Create projects collection
db.projects.insertOne({
  title: \"My Portfolio Website\",
  description: \"A responsive portfolio built with Next.js\",
  technologies: [\"Next.js\", \"React\", \"MongoDB\"],
  link: \"https://myportfolio.com\",
  github: \"https://github.com/myusername/portfolio\",
  featured: true,
  createdAt: new Date()
})

// Create skills collection
db.skills.insertOne({
  category: \"Frontend\",
  skills: [\"React\", \"Next.js\", \"JavaScript\", \"CSS\"],
  proficiency: \"Expert\",
  createdAt: new Date()
})
\\\

---

## Troubleshooting

### Cannot Connect to MongoDB

**Issue**: \"connection refused\" error

**Solutions**:
- Local: Make sure MongoDB is running (\mongod\ in terminal)
- Atlas: Check your connection string and credentials
- Check firewall settings
- Verify MongoDB service is running (Windows Services)

### Wrong Database URI

**Issue**: Data not saving or appearing

**Solution**:
- Verify \MONGODB_URI\ in \ackend/.env\
- Local should be: \mongodb://localhost:27017/portfolio\
- Atlas should include credentials and cluster name

### Collections Not Appearing

**Issue**: Can't see data in Compass or Atlas UI

**Solution**:
- Collections are created on first insert
- Add sample data first
- Refresh the UI

### Port 27017 Already in Use

**Issue**: MongoDB can't start

**Solution**:
- Kill process using the port:
  \\\powershell
  Get-Process -Id (Get-NetTCPConnection -LocalPort 27017).OwningProcess | Stop-Process -Force
  \\\
- Or change port in MongoDB config

---

## Security Best Practices

1. **Never commit .env files** - they contain sensitive data
2. **Use strong passwords** for MongoDB Atlas
3. **Change JWT_SECRET** in \.env\ to a unique value
4. **Limit network access** in MongoDB Atlas
5. **Use HTTPS** for production deployments

---

## Next Steps

After setting up MongoDB:
1. Start your backend: \cd backend && npm run dev\
2. Start your frontend: \
pm run dev\
3. Visit http://localhost:3000
4. Add your portfolio content

Happy database building! 
