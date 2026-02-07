# 🚀 Getting MongoDB Running

## Option 1: Local MongoDB Installation (Windows)

### Step 1: Download MongoDB
1. Go to: https://www.mongodb.com/try/download/community
2. Download the **Windows x64 MSI** version
3. Run the installer
4. Choose "Complete" installation
5. Accept the default install path: `C:\Program Files\MongoDB\Server\`

### Step 2: Start MongoDB Service
```powershell
# In a NEW PowerShell terminal, run:
mongod
```

You should see:
```
[initandlisten] waiting for connections on port 27017
```

**LEAVE THIS TERMINAL OPEN** - MongoDB will keep running

### Step 3: Test Connection
In another terminal:
```powershell
mongosh
```

You should see:
```
test> 
```

Type `exit()` to quit mongosh

---

## Option 2: MongoDB Atlas (Cloud - No Installation Needed)

### Step 1: Create Free Account
1. Go to: https://www.mongodb.com/cloud/atlas
2. Sign up (it's free!)
3. Create a cluster (select free tier)

### Step 2: Get Connection String
1. In Atlas, click "Connect"
2. Select "Drivers" tab
3. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

### Step 3: Update Your .env File
Edit `.env` in your project:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/iswarya-hospital
```

**That's it!** The server will connect automatically.

---

## ✅ Server is Ready!

Your NestJS server successfully compiled with **0 errors**! 🎉

**Next Steps:**

1. **Open a NEW PowerShell terminal**
2. **Start MongoDB:**
   ```powershell
   mongod
   ```
   Or use MongoDB Atlas (connection in .env)

3. **The server will auto-reconnect** - you'll see:
   ```
   LOG [NestApplication] Nest application successfully started +3ms
   🏥 Iswarya Hospital API running on http://localhost:3000
   ```

4. **Open browser:** http://localhost:3000

---

## 🐛 Troubleshooting

**MongoDB not found?**
- Make sure it's installed from: https://www.mongodb.com/try/download/community
- Or use MongoDB Atlas instead (cloud version)

**Still can't connect?**
- Check .env file has correct MONGODB_URI
- Make sure `mongod` is running in another terminal
- Check your firewall isn't blocking port 27017

**Server not starting?**
- The terminal output at the bottom will show any errors
- You should see "Found 0 errors" before "waiting for connections"

---

## 📱 Access Your Website

Once MongoDB is running and the server connects, visit:

- **Home:** http://localhost:3000
- **Doctors:** http://localhost:3000/doctors
- **Blog:** http://localhost:3000/blog
- **Contact:** http://localhost:3000/contact
- **About:** http://localhost:3000/about

**All 9 pages are ready to access!**

---

## 💾 Populate Database

Once connected, populate with sample data:

```powershell
npm run seed
```

This adds:
- 5 Doctors
- 4 Treatments
- 4 Services
- 5 Blog Posts

**You're all set! 🎉**
