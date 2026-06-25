# Vercel Deployment Guide

## Prerequisites
- GitHub account with your code pushed
- Vercel account (sign up at vercel.com)
- MongoDB Atlas account for database

## Deployment Steps

### Option 1: Deploy as Monorepo (Recommended for Simple Setup)

1. **Install Vercel CLI** (Optional):
   ```bash
   npm install -g vercel
   ```

2. **Deploy via Vercel Dashboard**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository: `VanshikaChaudhary12/Hospital-Management-System`
   - Configure project:
     - Framework Preset: Create React App
     - Root Directory: `frontend`
     - Build Command: `npm run build`
     - Output Directory: `build`

3. **Set Environment Variables in Vercel**:
   
   **For Frontend Project**:
   - `REACT_APP_API_URL` = Your backend API URL (e.g., `https://your-backend.vercel.app/api`)

   **For Backend Project** (Deploy separately):
   - `MONGODB_URI` = Your MongoDB Atlas connection string
   - `JWT_SECRET` = Your secret key
   - `NODE_ENV` = `production`
   - `FRONTEND_URL` = Your frontend Vercel URL

### Option 2: Deploy Separately (Recommended)

#### Deploy Backend:

1. Create a new project on Vercel
2. Import repository and select `backend` as root directory
3. Add environment variables:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hospital_management
   JWT_SECRET=your_secure_jwt_secret_key
   NODE_ENV=production
   FRONTEND_URL=https://your-frontend-url.vercel.app
   ```
4. Deploy and note the backend URL

#### Deploy Frontend:

1. Create another project on Vercel
2. Import repository and select `frontend` as root directory
3. Framework: Create React App
4. Add environment variable:
   ```
   REACT_APP_API_URL=https://your-backend-url.vercel.app/api
   ```
5. Deploy

### Important Notes:

1. **MongoDB Atlas Setup**:
   - Create a free cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Whitelist Vercel IPs (or use 0.0.0.0/0 for all IPs)
   - Get your connection string

2. **CORS Configuration**:
   - Backend is already configured to accept requests from your frontend
   - Update `FRONTEND_URL` environment variable with your actual frontend URL

3. **Socket.io Limitations**:
   - Socket.io may have limitations on Vercel's serverless functions
   - Consider using Vercel's Edge Functions or deploy backend on Railway/Render

### Alternative Backend Hosting (Recommended):

Since Vercel serverless functions have limitations with Socket.io, consider:

1. **Railway** (railway.app):
   - Better for Node.js apps with Socket.io
   - Free tier available
   - Simple deployment

2. **Render** (render.com):
   - Free tier for web services
   - Good Socket.io support

3. **Heroku** (heroku.com):
   - Reliable for Node.js apps
   - Easy setup

## Testing Deployment

1. Visit your frontend URL
2. Test login/register
3. Check if appointments work
4. Verify real-time updates (Socket.io)

## Troubleshooting

- **CORS errors**: Check FRONTEND_URL environment variable
- **API not connecting**: Verify REACT_APP_API_URL is correct
- **Database errors**: Check MongoDB Atlas IP whitelist
- **Socket.io not working**: Consider alternative backend hosting

## Rollback

If deployment fails, you can:
- Check logs in Vercel dashboard
- Revert to previous deployment
- Check environment variables

## CLI Deployment (Alternative)

```bash
# Login to Vercel
vercel login

# Deploy frontend
cd frontend
vercel --prod

# Deploy backend (in new terminal)
cd ../backend
vercel --prod
```
