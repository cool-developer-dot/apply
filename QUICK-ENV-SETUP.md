# ⚡ Quick `.env` File Setup

## 🎯 For Local Development & Testing

### Step 1: Create the `.env` File

**Option A: Using VS Code or Notepad**

1. Open your project folder: `C:\Users\mfara\Desktop\apply`
2. Create a new file named: `.env` (exactly this name, no .txt extension)
3. Copy and paste this content:

```env
MONGODB_URI=mongodb+srv://mfaranakbar30_db_user:4tUDyWe60UXrI5X0@cluster0.rxyynas.mongodb.net/student_applications?retryWrites=true&w=majority&appName=Cluster0
PORT=5000
NODE_ENV=production
```

4. Save the file

---

**Option B: Using PowerShell (Automatic)**

```powershell
cd C:\Users\mfara\Desktop\apply

@"
MONGODB_URI=mongodb+srv://mfaranakbar30_db_user:4tUDyWe60UXrI5X0@cluster0.rxyynas.mongodb.net/student_applications?retryWrites=true&w=majority&appName=Cluster0
PORT=5000
NODE_ENV=production
"@ | Out-File -FilePath ".env" -Encoding utf8
```

---

### Step 2: Verify It Works

```bash
# Install dependencies (if not already done)
npm install

# Start the server
npm start
```

**✅ You should see:**
```
🚀 Server is running on http://localhost:5000
✅ Connected to MongoDB successfully
```

---

### Step 3: Test the Application

1. **Open**: http://localhost:5000
2. **Fill out** the application form
3. **Submit** a test application
4. **Open**: http://localhost:5000/view-data.html
5. **Verify** your test data appears!

---

## 🔒 Security Notes

✅ `.env` is already in `.gitignore` - your credentials are safe!
✅ Don't share your `.env` file
✅ Don't commit `.env` to GitHub

---

## 🚀 For Deployment (Render/Heroku/Vercel)

When deploying, **don't upload `.env` file**. Instead, add environment variables in your hosting platform:

**Variable Name**: `MONGODB_URI`  
**Value**: `mongodb+srv://mfaranakbar30_db_user:4tUDyWe60UXrI5X0@cluster0.rxyynas.mongodb.net/student_applications?retryWrites=true&w=majority&appName=Cluster0`

---

## 📁 File Location

```
C:\Users\mfara\Desktop\apply\
├── .env                    ← CREATE THIS FILE
├── .gitignore              ← Already contains .env
├── index.html
├── server.js
├── package.json
└── ...
```

---

## ❓ Troubleshooting

### "Cannot find module 'dotenv'"
```bash
npm install dotenv
```

### "Connection failed"
1. Check if MongoDB URI is correct in `.env`
2. Make sure no extra spaces or line breaks
3. Restart the server: `npm start`

### "Port 5000 already in use"
Change PORT in `.env`:
```env
PORT=3000
```

---

## ✅ Quick Checklist

- [ ] Created `.env` file in project root
- [ ] Copied MongoDB URI correctly
- [ ] Saved file (not as .txt!)
- [ ] Ran `npm install`
- [ ] Ran `npm start`
- [ ] Saw "✅ Connected to MongoDB successfully"
- [ ] Tested form submission
- [ ] Data appears in admin dashboard

---

**🎉 Once all checkboxes are ✅, you're ready to deploy!**

See **DEPLOYMENT-GUIDE.md** for full deployment instructions to Render.com


