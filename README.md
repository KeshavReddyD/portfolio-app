# Portfolio - Full-Stack Application

A complete interactive portfolio built with **Next.js**, **React**, **Express.js**, **Node.js**, and **MongoDB**.

## Features

-  Modern, responsive design with custom CSS
-  Mobile-friendly interface
-  Fast performance with Next.js
-  Project showcase section
-  Skills management
-  Contact form with backend integration
-  MongoDB database for storing projects, skills, and messages
-  RESTful API with Express.js

## Tech Stack

### Frontend
- **Next.js** 14+ - React framework for production
- **React** 18+ - UI library
- **CSS Modules** - Component-scoped styling
- **Fetch API** - For making HTTP requests

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-Origin Resource Sharing
- **JWT** - JSON Web Tokens (for future authentication)

## Project Structure

\\\
portfolio-app/
 app/                          # Next.js frontend
    components/              # React components
       Header.js
       Footer.js
       ProjectCard.js
       SkillCard.js
    styles/                  # CSS modules
    contact/                 # Contact page
    projects/                # Projects page
    skills/                  # Skills page
    layout.js               # Root layout
    page.js                 # Home page
    globals.css             # Global styles
    page.module.css         # Home page styles
 backend/                     # Express API
    routes/
       projects.js
       skills.js
       contact.js
    models/
       Project.js
       Skill.js
       Contact.js
    server.js               # Express server
    package.json
    .env.example
 public/                      # Static files
 package.json                # Frontend dependencies
\\\

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

### Step 1: Clone and Install Frontend

\\\ash
cd portfolio-app
npm install
\\\

### Step 2: Install Backend Dependencies

\\\ash
cd backend
npm install
\\\

### Step 3: Configure MongoDB

1. If using MongoDB locally, make sure MongoDB is running
2. If using MongoDB Atlas:
   - Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Get your connection string

3. Create a \.env\ file in the \ackend\ folder:

\\\ash
cp .env.example .env
\\\

Edit the \.env\ file and update:
\\\
MONGODB_URI=mongodb://localhost:27017/portfolio
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key_here
\\\

## Running the Application

### Terminal 1: Start the Backend Server

\\\ash
cd backend
npm run dev
\\\

The API will run on \http://localhost:5000\

### Terminal 2: Start the Frontend Development Server

\\\ash
npm run dev
\\\

The frontend will run on \http://localhost:3000\

## Available Routes

### Frontend Routes
- \/\ - Home page
- \/projects\ - Projects showcase
- \/skills\ - Skills section
- \/contact\ - Contact form

### Backend API Endpoints

#### Projects
- \GET /api/projects\ - Get all projects
- \GET /api/projects/featured\ - Get featured projects
- \GET /api/projects/:id\ - Get single project
- \POST /api/projects\ - Create project
- \PUT /api/projects/:id\ - Update project
- \DELETE /api/projects/:id\ - Delete project

#### Skills
- \GET /api/skills\ - Get all skills
- \GET /api/skills/:category\ - Get skills by category
- \POST /api/skills\ - Create skill
- \PUT /api/skills/:id\ - Update skill
- \DELETE /api/skills/:id\ - Delete skill

#### Contact
- \GET /api/contact\ - Get all messages
- \POST /api/contact\ - Send message
- \PUT /api/contact/:id\ - Mark message as read
- \DELETE /api/contact/:id\ - Delete message

## Adding Sample Data

### Using MongoDB Compass or Atlas UI

1. Create collections: \projects\, \skills\, \contacts\
2. Add sample documents:

**Sample Project:**
\\\json
{
  \"title\": \"E-commerce Platform\",
  \"description\": \"Full-stack e-commerce application with payment integration\",
  \"technologies\": [\"Next.js\", \"React\", \"MongoDB\", \"Stripe\"],
  \"link\": \"https://ecommerce-demo.com\",
  \"github\": \"https://github.com/username/ecommerce\",
  \"image\": \"https://via.placeholder.com/400x300\",
  \"featured\": true
}
\\\

**Sample Skill:**
\\\json
{
  \"category\": \"Frontend\",
  \"skills\": [\"React\", \"Next.js\", \"JavaScript\", \"CSS\", \"HTML\"],
  \"proficiency\": \"Expert\"
}
\\\

## Customization

### Update Portfolio Information
1. Edit the home page content in \pp/page.js\
2. Update navigation links in \pp/components/Header.js\
3. Modify the footer in \pp/components/Footer.js\
4. Add your projects and skills via the API or MongoDB

### Styling
- Global styles: \pp/globals.css\
- Component styles: \pp/styles/*.module.css\
- Update colors in CSS files (currently using purple gradient: #667eea to #764ba2)

## Deployment

### Frontend (Vercel)
\\\ash
npm run build
vercel deploy
\\\

### Backend (Heroku, Railway, or similar)
1. Push code to GitHub
2. Connect to deployment platform
3. Set environment variables
4. Deploy

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running (for local setup)
- Check connection string in .env
- Verify network access (for MongoDB Atlas)

### CORS Issues
- Backend CORS is configured to accept requests from all origins
- Modify in \ackend/server.js\ if needed

### Port Already in Use
- Change PORT in \.env\ (backend)
- For frontend, use: \
pm run dev -- -p 3001\

## Future Enhancements

- [ ] User authentication and admin panel
- [ ] Blog section
- [ ] Dark mode toggle
- [ ] Testimonials section
- [ ] Resume download
- [ ] Analytics integration
- [ ] Email notifications
- [ ] Image upload functionality

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, feel free to:
- Check the documentation
- Review the code comments
- Create an issue on GitHub

---

**Happy Building! **
