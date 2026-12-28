# Data Collection Website

A simple data collection website with admin dashboard for tracking household information.

## Features
- Data collection form (Name, City, Number of people)
- Admin login (User/123)
- Data table view for admins
- Success popup on submission
- Auto-clear form after submission

## Live Demo
Deployed on Render: https://data-collection-sample.onrender.com

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Database: JSON file (can be migrated to PostgreSQL)

## Local Development

### Prerequisites
- Node.js (v18+)
- npm

### Setup
```bash
# Clone the repository
git clone https://github.com/imshubhamk23/Data-collection-sample.git
cd Data-collection-sample

# Install dependencies
npm install

# Start the development server
npm start

# Website available at http://localhost:3000
```

### API Endpoints
- `POST /submit` - Save form data
- `GET /data` - Retrieve all saved data

## Deployment

### Render (Free Tier)
1. Create account at https://render.com
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Environment: Node.js

### GitHub Actions (Automatic Deploy)
This project includes GitHub Actions workflow for automatic deployment to Render:

1. Fork this repository
2. Add REACT_APP_RENDER_URL secret in GitHub repo settings
3. Push changes to main branch
4. Render will automatically deploy

## Environment Variables
- `PORT` - Server port (auto-assigned by Render)

## License
MIT