# 🚗 Cool Breeze Cars - Premium Car Rental Platform

A modern, full-stack car rental application built with **Next.js 14+**, featuring stunning glassmorphism design, smooth animations, and a premium user experience.

## ✨ Features

- 🎨 **Modern UI/UX** - Glassmorphism design with smooth animations
- ⚡ **Next.js 14+ App Router** - Latest Next.js features with server components
- 🎭 **Framer Motion** - Buttery smooth animations and transitions
- 💎 **NextUI Components** - Beautiful, accessible UI components
- 🎯 **TypeScript** - Type-safe development
- 🎨 **Tailwind CSS** - Utility-first styling with custom design system
- 📱 **Fully Responsive** - Works seamlessly on all devices
- 🔍 **SEO Optimized** - Proper meta tags and semantic HTML
- ✅ **Form Validation** - React Hook Form + Zod for robust form handling
- 🌙 **Dark Mode** - Sleek dark theme optimized for luxury aesthetic

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14+** | React framework with App Router |
| **TypeScript** | Type safety and better DX |
| **Tailwind CSS** | Utility-first CSS framework |
| **NextUI** | React UI library with glassmorphism |
| **Framer Motion** | Animation library |
| **Lucide React** | Modern icon library |
| **React Hook Form** | Form state management |
| **Zod** | Schema validation |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd CarRental
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
CarRental/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Homepage
│   ├── providers.tsx        # Client-side providers (NextUI)
│   └── globals.css          # Global styles
├── components/              # Reusable components
│   ├── Navbar.tsx          # Navigation bar
│   ├── Footer.tsx          # Footer component
│   ├── CarCard.tsx         # Car display card
│   └── BookingForm.tsx     # Booking form with validation
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 🎨 Design System

### Color Palette

- **Primary**: Blue gradient (#0072f5)
- **Accent**: Amber gradient (#f59e0b)
- **Background**: Dark gradient (#0a0a0a to #1a1a2e)

### Typography

- **Display Font**: Outfit (headings, titles)
- **Body Font**: Inter (paragraphs, UI text)

### Key Features

- **Glassmorphism**: Frosted glass effect with backdrop blur
- **Smooth Animations**: Framer Motion for micro-interactions
- **Custom Scrollbar**: Gradient-styled scrollbar
- **Glow Effects**: Subtle glows on interactive elements

## 📦 Available Components

### `<Navbar />`
Responsive navigation bar with mobile menu and glassmorphic design.

### `<Footer />`
Comprehensive footer with links, contact info, and social media.

### `<CarCard />`
Reusable card component for displaying vehicle information.

```tsx
<CarCard
  id="1"
  name="Tesla Model S"
  category="Electric"
  image="/car.jpg"
  price={150}
  rating={4.8}
  passengers={5}
  transmission="Auto"
  fuelType="Electric"
  featured={true}
/>
```

### `<BookingForm />`
Complete booking form with validation using React Hook Form and Zod.

## 🔧 Configuration

### Tailwind Config
Custom configuration includes:
- NextUI integration
- Custom color palette
- Glassmorphism utilities
- Animation presets

### Environment Variables
Create a `.env.local` file for environment-specific configuration:

```env
NEXT_PUBLIC_API_URL=your_api_url
```

## 📝 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🎯 Roadmap

- [ ] Add car browsing/filtering page
- [ ] Implement booking system
- [ ] Add user authentication
- [ ] Create admin dashboard
- [ ] Integrate payment gateway
- [ ] Add real-time availability
- [ ] Implement review system
- [ ] Add map integration

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- NextUI for the beautiful component library
- Framer Motion for animation capabilities
- Lucide for the icon set
- Tailwind CSS for the styling framework

---

Built with ❤️ using Next.js 14+ and modern web technologies.
