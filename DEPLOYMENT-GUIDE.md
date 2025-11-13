# 🚀 Complete Deployment Guide - Student Application Portal

## Overview
We'll deploy your website using:
- **Render.com** - For hosting your website (Free)
- **MongoDB Atlas** - For your database (Free)

Total Cost: **FREE** ✅

---

## STEP 1: Prepare MongoDB Atlas (Cloud Database)

### 1.1 Create MongoDB Atlas Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Click **"Sign up"**
3. Fill in:
   - Email address
   - Password
   - First name, Last name
4. Click **"Create your Atlas account"**
5. Verify your email

### 1.2 Create a Free Cluster
1. After login, click **"Build a Database"**
2. Choose **"M0 FREE"** (Shared cluster)
3. Select:
   - Cloud Provider: **AWS**
   - Region: Choose closest to you (e.g., **US East**)
4. Cluster Name: Leave as **"Cluster0"** or name it "StudentPortal"
5. Click **"Create"**

### 1.3 Set Up Database Access
1. Click **"Database Access"** in left sidebar
2. Click **"Add New Database User"**
3. Fill in:
   - Authentication Method: **Password**
   - Username: `admin` (or your choice)
   - Password: Click **"Autogenerate Secure Password"** and COPY IT!
   - Save password somewhere safe!
4. Database User Privileges: **Read and write to any database**
5. Click **"Add User"**

### 1.4 Set Up Network Access
1. Click **"Network Access"** in left sidebar
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (0.0.0.0/0)
4. Click **"Confirm"**

### 1.5 Get Connection String
1. Click **"Database"** in left sidebar
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string (looks like):
   ```
   mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. **IMPORTANT:** Replace `<password>` with your actual password from step 1.3
6. Add database name after `.net/`: 
   ```
   mongodb+srv://admin:yourpassword@cluster0.xxxxx.mongodb.net/student_applications?retryWrites=true&w=majority
   ```
7. Save this connection string - you'll need it!

---

## STEP 2: Prepare Your Project for Deployment

This is already done automatically! But here's what's needed:
- ✅ package.json with dependencies
- ✅ server.js as entry point
- ✅ Environment variables setup (.env)

---

## STEP 3: Create GitHub Repository (Required for Render)

### 3.1 Create GitHub Account (if you don't have one)
1. Go to: https://github.com/signup
2. Create your account
3. Verify your email

### 3.2 Create New Repository
1. Go to: https://github.com/new
2. Fill in:
   - Repository name: `student-application-portal`
   - Description: "Huawei-style student application portal"
   - **Public** (required for free Render deployment)
3. Click **"Create repository"**

### 3.3 Push Your Code to GitHub
Open PowerShell in your project folder and run:

```powershell
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Student Application Portal"

# Add remote (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/student-application-portal.git

# Push to GitHub
git push -u origin master
```

If it asks for login, use your GitHub username and password (or personal access token).

---

## STEP 4: Deploy to Render.com

### 4.1 Create Render Account
1. Go to: https://render.com/
2. Click **"Get Started"**
3. Sign up with **GitHub** (easiest way)
4. Authorize Render to access your GitHub

### 4.2 Create New Web Service
1. Click **"New +"** button (top right)
2. Select **"Web Service"**
3. Connect your repository:
   - Find `student-application-portal`
   - Click **"Connect"**

### 4.3 Configure Web Service
Fill in the following:

**Basic Settings:**
- Name: `student-portal` (or your choice)
- Region: Choose closest to you
- Branch: `master` or `main`
- Root Directory: (leave empty)
- Runtime: **Node**
- Build Command: `npm install`
- Start Command: `npm start`

**Instance Type:**
- Select **"Free"** ✅

### 4.4 Add Environment Variables
Scroll down to **"Environment Variables"** section and add:

Click **"Add Environment Variable"** for each:

1. **MONGODB_URI**
   - Value: Your MongoDB Atlas connection string from Step 1.5
   - Example: `mongodb+srv://admin:yourpassword@cluster0.xxxxx.mongodb.net/student_applications?retryWrites=true&w=majority`

2. **PORT**
   - Value: `5000`

3. **NODE_ENV**
   - Value: `production`

### 4.5 Deploy!
1. Click **"Create Web Service"**
2. Wait 3-5 minutes for deployment
3. Render will show deployment logs
4. When you see "✅ Live" - your site is deployed!

### 4.6 Get Your Live URL
Your website will be live at:
```
https://student-portal.onrender.com
```
(Replace `student-portal` with your chosen name)

---

## STEP 5: Test Your Deployed Website

1. Open your Render URL in browser
2. Test navigation (Home, Opportunities, Apply, Contact)
3. Submit a test application
4. Check admin dashboard: `https://your-url.onrender.com/view-data.html`

---

## 🎯 IMPORTANT NOTES

### File Uploads on Free Tier
⚠️ **Important**: On Render's free tier, uploaded files (resumes) will be **deleted when the server restarts** (every ~15 mins of inactivity).

**Solutions:**
1. **For now (Testing)**: Just know files may disappear
2. **For production**: Use cloud storage like:
   - Cloudinary (free tier)
   - AWS S3
   - Google Cloud Storage

I can help you set up cloud storage later if needed!

### Free Tier Limitations
- Server "spins down" after 15 minutes of inactivity
- First visit after inactivity takes 30-60 seconds to load
- 750 hours/month (enough for full-time usage)

### Keeping Your Site Active
To prevent spin-down, you can:
1. Use a service like **UptimeRobot** (free) to ping your site every 5 minutes
2. Visit your site regularly

---

## 🔧 Updating Your Deployed Website

Whenever you make changes:

```powershell
# In your project folder
git add .
git commit -m "Description of changes"
git push
```

Render will automatically detect changes and redeploy! ✅

---

## 📱 Your Live URLs

After deployment, you'll have:
- **Main Website**: `https://your-app.onrender.com`
- **Admin Dashboard**: `https://your-app.onrender.com/view-data.html`
- **API**: `https://your-app.onrender.com/api/applications`

---

## 🆘 Troubleshooting

### Issue: "Application failed to respond"
- Check Render logs for errors
- Make sure MongoDB connection string is correct
- Verify all environment variables are set

### Issue: "Cannot connect to MongoDB"
- Check MongoDB Atlas Network Access allows 0.0.0.0/0
- Verify connection string has correct password
- Ensure database user has read/write permissions

### Issue: "Page not loading"
- Free tier spins down after inactivity
- Wait 30-60 seconds on first load
- Check Render dashboard for service status

---

## 🎉 You're Done!

Your website is now live and accessible from anywhere in the world!

Share your URL: `https://your-app.onrender.com`

---

## Need Help?
If you face any issues during deployment, let me know which step you're stuck on!

