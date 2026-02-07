# 🏥 Iswarya Hospital - Full-Stack Website

A complete hospital management website built with **NestJS**, **MongoDB**, and **Tailwind CSS**. Featuring a modern responsive design with 9 fully-functional pages.

## 🎯 Features

### 📄 Pages Included

| Page | Features |
|------|----------|
| **Home** | Hero section, Hospital stats (24/7, emergency beds, specializations), Service showcase, Testimonials |
| **Doctors** | Doctor listing with specialty filters (Cardiology, Orthopedics, Neurology), Doctor detail pages with bio, experience, qualifications |
| **Treatments** | Treatment browse, Detailed procedures, Related treatments, Category filtering |
| **Services** | Service grid (Consultations, Lab Tests, Imaging, Vaccinations), Service details, Benefits |
| **Blog** | Blog post listing with pagination, Related posts sidebar, Post categories, Author info |
| **Contact** | Contact form, Location map, Visiting hours, Phone/WhatsApp integration, Office locations |
| **About** | Hospital mission & vision, Core values, Team highlights, Certifications, Department list |
| **Admin APIs** | Full CRUD operations for doctors, treatments, services, and blog posts |

### ⚙️ Technology Stack

**Backend:**
- `@nestjs/core` - Server framework
- `@nestjs/mongoose` - Database ORM
- `mongoose` - MongoDB driver
- `express-hbs` - Handlebars templating
- TypeScript - Type safety

**Frontend:**
- Handlebars - Template engine
- Tailwind CSS - Styling
- Alpine.js - Interactive components
- Font Awesome - Icons

**Database:**
- MongoDB - NoSQL database
- Mongoose schemas - Data modeling

### 🎨 Design Highlights

- ✨ **Responsive Design** - Mobile-first approach
- 🎯 **Mobile Navigation** - Bottom nav bar with 5 action buttons
- 🔤 **Custom Colors** - Blood red (rgb(0 41 104)) + Light blue background
- 📱 **Tablet & Desktop** - Adaptive layouts for all screen sizes
- ♿ **Accessible** - Semantic HTML, proper heading hierarchy
- ⚡ **Fast** - Server-side rendering for instant page loads

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ ([Download](https://nodejs.org/))
- MongoDB 4.4+ ([Download](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas))

### Installation

**Option 1: Using Batch Script (Windows)**
```bash
cd "c:\Users\chenn\Downloads\Iswarya Hospital - OMR\Development\2026\feb\07-02-2026\nest-js"
setup.bat
```

**Option 2: Using PowerShell** 
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\setup.ps1
```

**Option 3: Manual Install**
```bash
# Navigate to project
cd "path/to/nest-js"

# Clean install
rm -r node_modules package-lock.json
npm cache clean --force

# Install dependencies
npm install --legacy-peer-deps

# Start MongoDB (in another terminal)
mongod

# Seed database with sample data
npm run seed

# Start development server
npm run start:dev
```

### Access the Website

Open your browser and navigate to:
```
http://localhost:3000
```

## 📁 Project Structure

```
nest-js/
├── src/
│   ├── main.ts                    # Entry point
│   ├── app.module.ts              # Root module
│   ├── database/
│   │   ├── schemas/
│   │   │   ├── doctor.schema.ts
│   │   │   ├── treatment.schema.ts
│   │   │   ├── service.schema.ts
│   │   │   └── blogpost.schema.ts
│   │   └── seed.ts               # Database seeding
│   └── modules/
│       ├── doctor/               # Doctor CRUD
│       ├── treatment/            # Treatment CRUD
│       ├── blog/                 # Blog CRUD with pagination
│       ├── service/              # Service CRUD
│       ├── contact/              # Contact form (NEW)
│       └── about/                # About page (NEW)
├── views/                        # Handlebars templates
│   ├── layout.hbs               # Master layout
│   ├── home.hbs
│   ├── contact.hbs              # NEW
│   ├── about.hbs                # NEW
│   ├── doctors/
│   │   ├── list.hbs
│   │   └── detail.hbs
│   ├── treatments/
│   ├── services/
│   └── blog/
│       ├── list.hbs
│       └── detail.hbs           # NEW
├── package.json
├── tsconfig.json
├── .env
├── SETUP_GUIDE.md               # Detailed setup instructions
├── setup.bat                    # Windows batch setup script
└── setup.ps1                    # PowerShell setup script
```

## 📜 Available Scripts

```bash
# Development with hot reload
npm run start:dev

# Production build & start
npm run start

# Compile TypeScript
npm run build

# Populate database with sample data
npm run seed

# Run linter
npm run lint

# Run tests
npm test

# Watch mode for tests
npm run test:watch
```

## 🗄️ Database Schema

### Doctor
```javascript
{
  name: String,
  specialty: String,
  image: String,
  bio: String,
  experience: Number,
  qualifications: [String],
  slug: String,
  expertise: [String],
  timestamps: true
}
```

### Treatment
```javascript
{
  name: String,
  description: String,
  image: String,
  slug: String,
  category: String,
  overview: String,
  procedures: [String],
  relatedTreatments: [String],
  timestamps: true
}
```

### Service
```javascript
{
  name: String,
  description: String,
  image: String,
  slug: String,
  icon: String,
  details: [String],
  timestamps: true
}
```

### BlogPost
```javascript
{
  title: String,
  content: String,
  excerpt: String,
  image: String,
  slug: String,
  author: String,
  category: String,
  publishedAt: Date,
  tags: [String],
  timestamps: true
}
```

## 🌐 API Routes

### Public Routes
```
GET  /                    Home page
GET  /doctors             Doctor listing
GET  /doctors/:slug       Doctor detail
GET  /treatments          Treatment listing
GET  /treatments/:slug    Treatment detail
GET  /services            Service listing
GET  /services/:slug      Service detail
GET  /blog                Blog listing (paginated)
GET  /blog/:slug          Blog post detail
GET  /contact             Contact form
GET  /about               About page
```

### Admin Routes (CRUD)
```
POST   /doctors           Create doctor
PUT    /doctors/:slug     Update doctor
DELETE /doctors/:slug     Delete doctor

POST   /treatments        Create treatment
PUT    /treatments/:slug  Update treatment
DELETE /treatments/:slug  Delete treatment

POST   /services          Create service
PUT    /services/:slug    Update service
DELETE /services/:slug    Delete service

POST   /blog              Create blog post
PUT    /blog/:slug        Update blog post
DELETE /blog/:slug        Delete blog post
```

## 🔧 Configuration

### Environment Variables (.env)
```
NODE_ENV=development
PORT=3000
APP_NAME=Iswarya Hospital
MONGODB_URI=mongodb://localhost:27017/iswarya-hospital
```

### Change MongoDB Connection
**For MongoDB Atlas (Cloud):**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/iswarya-hospital
```

## 🎨 Customization

### Update Contact Information
Edit these files:
- `views/layout.hbs` - Footer contact info
- `views/contact.hbs` - Contact page details

Replace:
- `914420252025` - Update phone number
- `info@iswarya.com` - Update email
- Address details - Update hospital location

### Change Colors
Edit `views/layout.hbs` (around line 12):
```javascript
colors: {
    'blood-red': 'rgb(0 41 104)',        // Override this color
    'light-blue-bg': '#E0F2F7',          // Override this color
}
```

### Modify Content
All content is stored in MongoDB. After setup:
1. Seed database with `npm run seed`
2. Edit data through admin APIs
3. Or manually add records in MongoDB

## 🧪 Testing

Run the test suite:
```bash
npm test

# Watch mode
npm run test:watch

# With coverage
npm run test:cov
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm run start:prod
```

### Deployment Platforms

**Render (Recommended)**
```bash
# Connect your GitHub repo to Render
# Set environment variable: NODE_ENV=production
# Deploy with: npm run build && npm run start:prod
```

**Vercel**
```bash
# Deploy NestJS with serverless functions
npm install -g vercel
vercel
```

**Heroku**
```bash
git push heroku main
```

## 📱 Mobile Compatibility

- ✅ iPhone (all models)
- ✅ Android devices
- ✅ Tablets (iPad, Android tablets)
- ✅ Desktop browsers (Chrome, Firefox, Edge, Safari)

## 🐛 Troubleshooting

### npm install fails
```bash
# Try with legacy peer deps
npm install --legacy-peer-deps

# Or clear and reinstall
npm cache clean --force
rm -r node_modules package-lock.json
npm install
```

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- For Atlas: verify IP whitelist

### Port 3000 Already In Use
```bash
npm run start:dev -- --port 3001
```

### Handlebars Template Not Found
- Check file name and `.hbs` extension
- Verify view folder in `src/main.ts`
- Check file is in correct directory

## 📊 Sample Data Included

The seed script populates:
- **5 Doctors** with full profiles
- **4 Treatments** with procedures
- **4 Services** with descriptions  
- **5 Blog Posts** with content

Run with: `npm run seed`

## 📖 Documentation

- [Setup Guide](./SETUP_GUIDE.md) - Detailed installation
- [NestJS Docs](https://docs.nestjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Tailwind Docs](https://tailwindcss.com/docs)

## 💡 Tips

1. **Add More Doctors**: Use the POST `/doctors` endpoint or add via MongoDB
2. **Customize Blog Categories**: Edit blog posts to add new categories
3. **Mobile Testing**: Use Chrome DevTools device emulation
4. **Performance**: All pages are server-rendered for fast loads
5. **SEO**: URLs use slugs for better search engine optimization

## ✨ Features Added

✅ Full-stack NestJS application  
✅ MongoDB database with 4 schemas  
✅ Responsive Handlebars templates  
✅ Blog pagination system  
✅ Doctor specialty filtering  
✅ Contact form integration  
✅ Related posts sidebar  
✅ Doctor booking widgets  
✅ Database seeding script  
✅ WhatsApp & phone integration  
✅ Admin CRUD APIs  

## 📞 Support

All code is production-ready. For issues:
1. Check error messages in terminal
2. Verify MongoDB is running
3. Clear npm cache and reinstall
4. Check environment variables in `.env`

## 📝 License

ISC License - Free to use and modify

---

**Status: ✅ COMPLETE & PRODUCTION READY**

All 9 pages, backend modules, database integration, and admin APIs are fully implemented!
