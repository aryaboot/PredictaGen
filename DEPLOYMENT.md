# PredictaGen - Deployment Guide

This guide will help you deploy PredictaGen to production environments.

## 🌐 Deployment Platforms

### Backend: Render.com
### Frontend: Vercel.com

## 🚀 Backend Deployment (Render)

### Prerequisites
- GitHub repository with PredictaGen code
- PostgreSQL database (provided by Render or external)

### Steps

1. **Create a New Web Service**
   - Go to https://render.com
   - Click "New" → "Web Service"
   - Connect your GitHub account and select the repository

2. **Configure the Service**
   - **Name**: predictagen-backend
   - **Environment**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Branch**: main (or your production branch)

3. **Set Environment Variables**
   Click on "Environment" tab and add:
   ```env
   DATABASE_URL=postgresql+psycopg2://user:password@host/database
   SECRET_KEY=your-secret-random-key-here
   DEBUG=False
   ```

4. **Create PostgreSQL Database**
   - Go to Render Dashboard
   - Click "New" → "PostgreSQL"
   - Choose a name and region
   - Copy the **Internal Database URL**
   - Add it to environment variables as `DATABASE_URL`

5. **Initialize Database**
   After first deployment, SSH into your instance or use Render Shell:
   ```bash
   python init_db.py
   ```

6. **Deploy**
   - Click "Manual Deploy" → "Deploy latest commit"
   - Your API will be available at: `https://your-app-name.onrender.com`

### Custom Domain (Optional)
- Go to your service settings
- Add custom domain
- Update DNS records as instructed

## 🚀 Frontend Deployment (Vercel)

### Prerequisites
- GitHub repository with PredictaGen code
- Backend API URL from Render

### Steps

1. **Create a New Project**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository

2. **Configure the Project**
   - **Framework Preset**: Vite
   - **Root Directory**: frontend
   - **Build Command**: `npm run build`
   - **Output Directory**: dist

3. **Set Environment Variables**
   Click on "Environment Variables" and add:
   ```env
   VITE_API_URL=https://your-backend.onrender.com
   ```

4. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy your frontend
   - Your app will be available at: `https://your-app.vercel.app`

### Custom Domain (Optional)
- Go to project settings → Domains
- Add your custom domain
- Update DNS records as instructed

## 🐳 Docker Deployment

### Local Docker Setup

```bash
# Build and start containers
docker-compose up

# Run migrations
docker-compose exec backend python init_db.py
```

### Production Docker Deployment

1. **Build Images**
   ```bash
   docker build -t predictagen-backend:latest .
   ```

2. **Run with Docker Compose**
   ```bash
   docker-compose -f docker-compose.yml up -d
   ```

3. **Access Services**
   - Backend: http://localhost:8000
   - Database: localhost:5432

## 🔐 Security Checklist

Before deploying to production:

- [ ] Change `SECRET_KEY` to a strong random value
- [ ] Set `DEBUG=False` in production
- [ ] Use HTTPS (automatic on Render/Vercel)
- [ ] Set up proper CORS origins
- [ ] Enable database backups
- [ ] Use environment variables for all secrets
- [ ] Set up proper database credentials
- [ ] Enable rate limiting (consider adding this)
- [ ] Set up monitoring and error tracking
- [ ] Configure proper logging

## 📊 Monitoring

### Render Monitoring
- Render provides built-in metrics
- Access logs in the Render dashboard
- Set up alerts for service failures

### Vercel Monitoring
- Vercel Analytics provides performance metrics
- Access logs in the Vercel dashboard
- Set up Web Vitals monitoring

## 🔧 Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql+psycopg2://...
SECRET_KEY=your-secret-key
DEBUG=False
```

### Frontend (.env)
```env
VITE_API_URL=https://your-backend.onrender.com
```

## 🧪 Post-Deployment Testing

After deployment:

1. Test home page loads
2. Test prediction form
3. Test results display
4. Test PDF download
5. Test authentication (if enabled)
6. Test CORS configuration

## 🐛 Troubleshooting

### Backend Issues
```bash
# Check logs
render logs tail

# Check database connection
render logs | grep "DATABASE_URL"
```

### Frontend Issues
```bash
# Check build logs
vercel logs

# Test API connection
curl https://your-backend.onrender.com/health
```

### Common Issues

**Issue**: CORS errors
- **Solution**: Update `allow_origins` in `main.py` with your frontend URL

**Issue**: Database connection errors
- **Solution**: Check DATABASE_URL is correct and database exists

**Issue**: Build failures
- **Solution**: Check build logs for specific errors

## 📈 Scaling

### Render
- Upgrade to paid plan for better performance
- Add more instances as needed
- Enable auto-scaling

### Vercel
- Upgrade to Pro plan for unlimited bandwidth
- Configure edge functions for better performance
- Set up CDN caching

## 🔄 Updates

### Update Process
1. Push changes to GitHub
2. Render/Vercel will auto-deploy
3. Monitor deployment logs
4. Test updated application

### Rollback
1. Go to deployment history
2. Select previous working deployment
3. Click "Rollback"

## 📞 Support

- Render Support: https://render.com/docs
- Vercel Support: https://vercel.com/docs
- PredictaGen Issues: GitHub Issues

---

**Remember**: Always test in staging environment before deploying to production!

