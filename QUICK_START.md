# ⚡ Quick Reference - Iswarya Hospital Website

## 🚀 Getting Started (Copy & Paste)

### Windows - Batch Script
```bash
cd "c:\Users\chenn\Downloads\Iswarya Hospital - OMR\Development\2026\feb\07-02-2026\nest-js"
setup.bat
```

### Windows - PowerShell
```powershell
cd "c:\Users\chenn\Downloads\Iswarya Hospital - OMR\Development\2026\feb\07-02-2026\nest-js"
.\setup.ps1
```

### macOS / Linux
```bash
cd path/to/nest-js
npm install --legacy-peer-deps
npm run seed
npm run start:dev
```

---

## 📋 Essential Commands

| Command | Purpose |
|---------|---------|
| `npm run start:dev` | Start with live reload |
| `npm run seed` | Populate database |
| `npm run build` | Compile TypeScript |
| `npm test` | Run tests |

---

## 🔗 Important URLs

| URL | Purpose |
|-----|---------|
| `http://localhost:3000` | Home page |
| `http://localhost:3000/doctors` | Doctors listing |
| `http://localhost:3000/blog` | Blog posts |
| `http://localhost:3000/contact` | Contact page |
| `http://localhost:3000/about` | About page |

---

## 📦 What's Included

✅ 9 Complete Pages  
✅ Full Backend API  
✅ MongoDB Integration  
✅ Database Seeding  
✅ Responsive Design  
✅ Admin CRUD Operations  
✅ Contact Form  
✅ Blog Pagination  
✅ Doctor Filtering  

---

## 🔧 Before Starting

1. **Install Node.js** - https://nodejs.org/
2. **Install MongoDB** - https://www.mongodb.com/try/download/community
3. **Start MongoDB** - Just run `mongod`
4. **Clone/Download Project** - You're ready!

---

## 📝 First Run Flow

1. Navigate to project
2. Run setup script
3. Seed database: `npm run seed`
4. Start server: `npm run start:dev`
5. Open: `http://localhost:3000`
6. Done! 🎉

---

## 💾 Database Commands

```bash
# Populate with sample data
npm run seed

# MongoDB Shell (check data)
mongosh
# Show databases: show dbs
# Use database: use iswarya-hospital
# Show collections: show collections
# View doctors: db.doctors.find()
```

---

## 🎨 Customization Checklist

- [ ] Update phone numbers (914420252025)
- [ ] Change hospital name/address
- [ ] Update email address
- [ ] Add real doctor photos
- [ ] Update service descriptions
- [ ] Change color scheme if desired
- [ ] Add more blog posts
- [ ] Update testimonials
- [ ] Configure email notifications
- [ ] Set up production database

---

## ❌ If Something Goes Wrong

**npm install fails?**
```bash
npm install --legacy-peer-deps
```

**Can't connect to MongoDB?**
- Check if `mongod` is running
- Verify connection string in `.env`

**Port 3000 in use?**
```bash
npm run start:dev -- --port 3001
```

**Template not found?**
- Check `.hbs` file exists in `views/`
- Verify filename matches controller

---

## 📞 Locations to Edit

| To Change | Edit File |
|-----------|-----------|
| Contact info | `views/layout.hbs`, `views/contact.hbs` |
| Page content | `views/*.hbs` files |
| Colors | `views/layout.hbs` line ~12 |
| Database data | Use `/doctors`, `/blog` etc. POST endpoints |
| Sample data | `src/database/seed.ts` |

---

## ✨ Project Status

```
✅ Frontend:          COMPLETE (9 pages)
✅ Backend:          COMPLETE (Full API)
✅ Database:         COMPLETE (4 schemas)
✅ Styling:          COMPLETE (Tailwind CSS)
✅ Mobile Design:    COMPLETE (Responsive)
✅ Documentation:    COMPLETE (Guides + README)

🟢 READY FOR DEPLOYMENT
```

---

## 🚀 Next Steps

1. **Install & Run** - Follow the "Getting Started" section
2. **Test Pages** - Visit all 9 pages in browser
3. **Customize Content** - Update doctor info, services, blog posts
4. **Add More Data** - Use admin APIs to create content
5. **Deploy** - Follow deployment guide in main README

---

## 📊 File Structure Quick View

```
views/              ← HTML templates
  └── All 9 pages here
  
src/                ← TypeScript code
  ├── modules/      ← Doctor, Blog, Services
  ├── database/     ← MongoDB schemas
  └── main.ts       ← Server entry point

package.json        ← Dependencies
.env               ← Configuration
```

---

**💡 Tip:** Read `README.md` for comprehensive documentation!

---

**Status: ✅ COMPLETE & READY TO USE**

Go ahead and run the setup script. Everything is ready!
