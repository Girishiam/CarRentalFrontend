# 🚀 Quick Start Guide - Cool Breeze Cars

Get up and running with Cool Breeze Cars in under 5 minutes!

## ⚡ Prerequisites

Make sure you have installed:
- **Node.js** 18.0 or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js)

## 📦 Installation

### Step 1: Navigate to Project Directory
```bash
cd CarRental
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages including:
- Next.js 14+
- React 19
- TypeScript
- Tailwind CSS
- NextUI
- Framer Motion
- Lucide React
- React Hook Form
- Zod

## 🎯 Running the Application

### Development Mode
```bash
npm run dev
```

The app will be available at:
- **Local**: http://localhost:3000
- **Network**: http://[your-ip]:3000

### Production Build
```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🎨 What's Included

### Pages
✅ **Homepage** (`/`) - Hero section with features and CTA  
✅ **Browse Cars** (`/browse`) - Car catalog with sample vehicles  
✅ **Booking** (`/booking`) - Complete booking form with validation  

### Components
✅ **Navbar** - Responsive navigation with mobile menu  
✅ **Footer** - Comprehensive footer with links  
✅ **CarCard** - Reusable car display component  
✅ **BookingForm** - Form with validation  

### Features
✅ Glassmorphism design  
✅ Smooth animations (Framer Motion)  
✅ Dark theme optimized  
✅ Fully responsive  
✅ TypeScript support  
✅ Form validation (Zod)  
✅ SEO optimized  

## 🛠️ Customization

### 1. Update Branding
Edit `lib/constants.ts`:
```typescript
export const APP_NAME = "Your Company Name";
export const CONTACT = {
  email: "your@email.com",
  phone: "+1 (555) 123-4567",
  address: "Your Address",
};
```

### 2. Modify Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    500: "#0072f5", // Change to your brand color
  },
  accent: {
    500: "#f59e0b", // Change to your accent color
  },
}
```

### 3. Add Your Cars
Edit `app/browse/page.tsx` and replace the sample data with your inventory.

### 4. Configure Forms
Edit `components/BookingForm.tsx` to customize form fields and validation.

## 📱 Testing Responsive Design

The application is fully responsive. Test on:
- **Mobile**: 375px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

## 🔍 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📂 Project Structure Overview

```
CarRental/
├── app/              # Pages and routes
├── components/       # Reusable components
├── lib/             # Utilities and constants
├── types/           # TypeScript definitions
├── public/          # Static assets
└── tailwind.config.ts  # Styling configuration
```

## 🎓 Learning Resources

### Next.js
- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)

### Styling
- [Tailwind CSS](https://tailwindcss.com/docs)
- [NextUI](https://nextui.org/docs)
- [Framer Motion](https://www.framer.com/motion/)

### Forms
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (Windows)
npx kill-port 3000

# Or use a different port
npm run dev -- -p 3001
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## 🚀 Next Steps

1. **Explore the Code**: Check out the components and pages
2. **Customize**: Update colors, fonts, and content
3. **Add Features**: Implement authentication, database, etc.
4. **Deploy**: Push to Vercel or your hosting platform

## 💡 Tips

- Use `"use client"` directive for components with interactivity
- Keep server components by default for better performance
- Use TypeScript types from `types/index.ts`
- Follow the styling guide in `DOCUMENTATION.md`

## 📞 Need Help?

- Check `DOCUMENTATION.md` for detailed information
- Review `README.md` for project overview
- Check Next.js documentation for framework-specific questions

---

**Happy Coding! 🎉**

Built with ❤️ using Next.js 14+ and modern web technologies.
