# Quick Start Guide

## Your portfolio app is ready! 

### What's Included:
 Complete Next.js frontend with React
 Express.js backend API
 MongoDB integration
 Beautiful, responsive design
 Component-based architecture
 Contact form with backend integration

### Project Location:
\\\
c:\Users\kesha\OneDrive\Desktop\portfolio-app
\\\

### Quick Start:

1. **Install Frontend Dependencies** (if not already done):
   \\\
   npm install
   \\\

2. **Install MongoDB**:
   - Download from: https://www.mongodb.com/try/download/community
   - Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

3. **Start Backend Server** (in separate terminal):
   \\\
   cd backend
   npm run dev
   \\\
    Backend runs on http://localhost:5000

4. **Start Frontend Server**:
   \\\
   npm run dev
   \\\
    Frontend runs on http://localhost:3000

5. **Add Your Content**:
   - Update \pp/page.js\ with your information
   - Add projects via API or MongoDB
   - Customize colors in CSS files

### Directory Structure:
\\\
portfolio-app/
 app/                          # Next.js Frontend
    components/              # Reusable React components
    styles/                  # CSS Modules
    contact/, projects/, skills/  # Page routes
    page.js                 # Home page

 backend/                     # Express.js API
    routes/                 # API endpoints
    models/                 # MongoDB schemas
    server.js              # Express server
    .env                   # Configuration

 public/                      # Static assets
 README.md                   # Full documentation
\\\

### Key Pages:
-  Home: http://localhost:3000/
-  Projects: http://localhost:3000/projects
-  Skills: http://localhost:3000/skills
-  Contact: http://localhost:3000/contact

### API Endpoints:
- \GET http://localhost:5000/api/projects\
- \GET http://localhost:5000/api/skills\
- \POST http://localhost:5000/api/contact\

### Next Steps:
1.  Customize your portfolio content
2.  Update colors and styling in CSS
3.  Add your project images
4.  Deploy to Vercel (frontend) and Heroku/Railway (backend)

### Customization Tips:
- **Colors**: Edit CSS files (currently purple #667eea)
- **Content**: Update components and pages
- **Database**: Add your projects/skills via MongoDB

### Need Help?
- See full README.md for detailed documentation
- Check backend/routes/ for API implementation
- Review components in app/components/ for UI structure

Happy coding! 
