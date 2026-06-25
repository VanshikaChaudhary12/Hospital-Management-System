# Environment Variables for Vercel Deployment

## Backend Environment Variables (Add in Vercel Dashboard)

MONGODB_URI=mongodb+srv://vanshikalatiyan40_db_user:gWjx7iNY9FKJQ7YZ@cluster0.pdozjwy.mongodb.net/hospital_management?retryWrites=true&w=majority&appName=Cluster0

JWT_SECRET=hms_jwt_secret_key_2024_secure_production

NODE_ENV=production

FRONTEND_URL=https://your-frontend-url.vercel.app

PORT=5000


## Frontend Environment Variables (Add in Vercel Dashboard)

REACT_APP_API_URL=https://your-backend-url.vercel.app/api


## Instructions:
1. Copy the MONGODB_URI exactly as shown above
2. Use the JWT_SECRET exactly as shown above
3. Update FRONTEND_URL after deploying frontend
4. Update REACT_APP_API_URL after deploying backend
