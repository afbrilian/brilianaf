# Personal Website - Afif Fahmi Brilian

A modern, responsive personal website built with React, TypeScript, and Tailwind CSS, featuring smooth animations and a professional design inspired by contemporary web design trends.

## 🚀 Features

- **Modern Design**: Clean, minimalistic design with warm orange accent colors
- **Responsive**: Mobile-first design that works perfectly on all devices
- **Smooth Animations**: Framer Motion animations for engaging user experience
- **TypeScript**: Full type safety and better developer experience
- **Contact Form**: Functional contact form with EmailJS integration
- **Production Ready**: ESLint, Prettier, and optimized build configuration

## 🛠️ Tech Stack

- **React 18** with Vite for fast development
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **EmailJS** for contact form functionality
- **React Icons** for consistent iconography

## 📦 Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd app
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp env.example .env
```

Edit `.env` and add your EmailJS credentials:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## 🚀 Development

Start the development server:

```bash
npm run dev
```

The website will be available at `http://localhost:5173`

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## 🎨 Design Features

### Color Palette

- **Primary**: Warm orange (#F97316) from CV
- **Secondary**: Deep charcoal (#1F2937)
- **Accent**: Amber gradient (#FCD34D to #F59E0B)
- **Background**: Clean white with subtle warm gray sections

### Animations

- Scroll-triggered fade-in animations
- Hover effects on interactive elements
- Smooth transitions between sections
- Magnetic hover effects on buttons
- Icon animations and micro-interactions

### Sections

1. **Hero**: Large name display with profile picture and contact info
2. **About**: Professional summary with key highlights
3. **Skills**: Categorized skill cards with animated tech icons
4. **Experience**: Timeline layout with expandable experience cards
5. **Education & Languages**: Clean layout with proficiency indicators
6. **Contact**: Functional form with EmailJS integration

## 🚀 Deployment

The website is ready for deployment to platforms like:

- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**

### Vercel Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure custom domain (brilian.af)
4. Deploy!

## 📁 Project Structure

```
src/
├── components/
│   ├── Navigation.tsx    # Sticky navigation with active section highlighting
│   ├── Hero.tsx          # Landing section with profile and contact info
│   ├── About.tsx         # Professional summary
│   ├── Skills.tsx        # Categorized skills with tech icons
│   ├── Experience.tsx    # Timeline of work experience
│   ├── Education.tsx     # Education and languages
│   └── Contact.tsx       # Contact form with EmailJS
├── App.tsx               # Main application component
├── main.tsx              # Application entry point
└── index.css             # Global styles and Tailwind imports
```

## 🎯 Key Features Implemented

- ✅ Production-ready TypeScript configuration
- ✅ ESLint and Prettier setup with strict rules
- ✅ Responsive design with mobile-first approach
- ✅ Smooth scroll animations with Framer Motion
- ✅ Contact form with EmailJS integration
- ✅ All CV content accurately represented
- ✅ Modern design inspired by contemporary websites
- ✅ Optimized build configuration
- ✅ Clean, maintainable code structure

## 📞 Contact

For any questions or feedback, please reach out via the contact form on the website or email hello@brilian.af.

---

Built with ❤️ by Afif Fahmi Brilian
