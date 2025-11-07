# NFT Marketplace Website

A modern, fully responsive NFT marketplace landing page built with React and Tailwind CSS. This project features a sleek dark-themed design with purple-blue gradients, interactive components, smooth animations, and optimized mobile experience.


## 🔗 Live Demo
[![View Live on Vercel](https://img.shields.io/badge/View%20Live-Vercel-blueviolet?style=for-the-badge&logo=vercel)](https://nft-marketplace-website-cf7offx3u-amrutas-projects-2a7a7151.vercel.app)


## 🚀 Features

- **Modern UI/UX Design**: Dark theme with blackish-purple gradient background and purple-blue accent colors
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices with breakpoint-specific styling
- **Interactive Components**: Hover effects, scale animations, and smooth transitions throughout
- **Component-Based Architecture**: Clean, modular React component structure for easy maintenance
- **Tailwind CSS 4.1**: Utility-first CSS framework for rapid development and consistent styling
- **Performance Optimized**: Fast loading with Vite build tool and optimized images

## 🎨 Design Highlights

- **Dark Gradient Background**: Blackish-purple gradient (`slate-900` → `purple-950` → `indigo-950`)
- **Gradient Buttons**: Purple-to-blue gradient buttons with hover effects and shadow glows
- **NFT Card Display**: Featured NFT card with responsive image (400px mobile, 384px desktop), countdown timer, and bid/purchase options
- **Statistics Dashboard**: Interactive stat cards showing Art Works (27K+), Auctions (20K+), and Artists (7K+)
- **Active Users Section**: Overlapping avatar circles with gradient backgrounds
- **Partner Logos Footer**: Blue-to-purple gradient footer with partner company logos (PayPal, Coinbase, Binance, etc.)
- **Smooth Animations**: Scale effects, shadows, and transitions on all interactive elements

## 🛠️ Technologies Used

- **React 19.1.1** - Modern UI library
- **Vite 7.1.2** - Fast build tool and dev server
- **Tailwind CSS 4.1.16** - Utility-first CSS framework
- **ESLint** - Code linting and quality assurance

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd website-page
```

2. Install dependencies:
```bash
npm install
```

## 🚀 Running the Project

### Development Mode
```bash
npm run dev
```
This will start the development server, typically at `http://localhost:5173`

### Build for Production
```bash
npm run build
```
This creates an optimized production build in the `dist` folder.

### Preview Production Build
```bash
npm run preview
```
Preview the production build locally before deployment.

### Linting
```bash
npm run lint
```
Run ESLint to check for code quality issues.

## 📁 Project Structure

```
website-page/
├── src/
│   ├── components/
│   │   └── Page/
│   │       ├── App.jsx              # Root app component with background
│   │       ├── Page.jsx             # Main page container
│   │       ├── Navbar.jsx           # Top navigation bar wrapper
│   │       ├── LeftNavbar.jsx       # "PLAY NFT" logo section
│   │       ├── CentreNavbar.jsx     # Navigation links (Home, Explore, etc.)
│   │       ├── RightNavbar.jsx      # Search and Register buttons
│   │       ├── Centre.jsx           # Main content container
│   │       ├── CentreLeft.jsx       # Text content section (heading, buttons, stats)
│   │       ├── CentreRight.jsx      # NFT card section with image
│   │       └── BottomNavbar.jsx     # Footer with partner logos
│   ├── App.jsx                       # Root component
│   ├── main.jsx                      # Application entry point
│   └── index.css                     # Global styles and Tailwind imports
├── public/                           # Static assets
├── package.json                      # Dependencies and scripts
├── vite.config.js                    # Vite configuration
└── README.md                         # This file
```

## 🎯 Component Overview

### **App.jsx**
- Root component with dark gradient background
- Full viewport height container
- Wraps the entire application

### **Page.jsx**
- Main page container with max-width (7xl) and responsive padding
- Contains Navbar, Centre, and BottomNavbar components
- Responsive horizontal padding: `px-4 sm:px-6 lg:px-8`

### **Navbar.jsx**
- Top navigation bar with three sections
- **Responsive**: Stacks vertically on mobile, horizontal on desktop
- **LeftNavbar**: "PLAY NFT" logo with gradient badge
- **CentreNavbar**: Navigation links (Home, Explore, Marketplace, Artists, News)
- **RightNavbar**: Search (icon-only on mobile) and Register buttons

### **Centre.jsx**
- Main content area with responsive flex layout
- **Mobile**: Stacked vertically (`flex-col`)
- **Desktop**: Side-by-side (`lg:flex-row`)
- **CentreLeft**: Text content section with heading, description, action buttons, statistics, and active users
- **CentreRight**: NFT card with image, countdown timer, and bid/purchase buttons

### **BottomNavbar.jsx**
- Footer section with partner company logos
- Blue-to-purple gradient background (`from-blue-500/70 to-purple-900/90`)
- Full-width container with centered content
- Responsive text sizing and spacing

## 🎨 Key Styling Features

### Interactive Elements
- **Hover Effects**: Scale transforms (`hover:scale-105`) on buttons, cards, and links
- **Active States**: Button press feedback (`active:scale-95`)
- **Shadow Effects**: 
  - Purple glow on gradient buttons (`hover:shadow-purple-500/50`)
  - White glow on outline buttons (`hover:shadow-white/20`)
- **Smooth Transitions**: All animations use `transition-all` with `duration-300` for fluid motion
- **Card Hover**: NFT card scales slightly (`hover:scale-[1.02]`) with shadow enhancement

### Color Scheme
- **Background**: Dark gradient from `slate-900` → `purple-950` → `indigo-950`
- **Primary Buttons**: Purple-to-blue gradient (`from-purple-600 to-blue-600`)
- **Secondary Buttons**: White outline with hover fill effect
- **Statistics Cards**: Semi-transparent purple-blue gradients with backdrop blur
- **Accents**: Purple and blue gradients throughout with various opacity levels

## 📱 Responsive Design

### Mobile (< 640px)
- **Navbar**: Vertical stack with centered alignment
- **Logo**: Smaller text (`text-xl`)
- **Navigation Links**: Smaller text (`text-sm`), reduced gaps (`gap-3`)
- **Buttons**: Icon-only search button, smaller padding
- **NFT Card**: Image height 400px, buttons stack vertically
- **Statistics**: Smaller cards (`min-w-[120px]`), reduced padding
- **Footer**: Centered logos, smaller text (`text-xs`)

### Tablet (640px - 1024px)
- **Navbar**: Horizontal layout begins
- **Buttons**: Full text visible, medium padding
- **NFT Card**: Image height 450px, buttons side-by-side
- **Statistics**: Standard sizing
- **Footer**: Text size increases (`text-sm md:text-base`)

### Desktop (> 1024px)
- **Navbar**: Full horizontal layout with optimal spacing
- **Centre Section**: Side-by-side layout for text and NFT card
- **NFT Card**: Full height (384px), optimal image display
- **All Elements**: Maximum sizing and spacing for desktop experience

### Breakpoints Used
- `sm:` - 640px and above (small tablets, large phones)
- `md:` - 768px and above (tablets)
- `lg:` - 1024px and above (desktops)

## 🔧 Customization Guide

### Changing Colors
Modify gradient colors in component className attributes:

**Background:**
```jsx
className='bg-gradient-to-br from-slate-900 via-purple-950 to-indigo-950'
```

**Primary Buttons:**
```jsx
className='bg-gradient-to-r from-purple-600 to-blue-600'
```

**Statistics Cards:**
```jsx
className='bg-gradient-to-br from-purple-800/50 to-blue-800/50'
```

**Footer:**
```jsx
className='bg-gradient-to-r from-blue-500/70 via-blue-600/60 to-purple-900/90'
```

### Adjusting Spacing
Tailwind spacing utilities are used throughout:
- **Padding**: `p-4`, `px-6`, `py-3` (responsive: `p-4 sm:p-6 md:p-9`)
- **Margins**: `mb-8`, `mt-4`, `gap-4` (responsive: `gap-2 sm:gap-3 md:gap-4`)
- **Responsive Breakpoints**: `sm:`, `md:`, `lg:` prefixes

### Modifying NFT Image
Replace the image URL in `CentreRight.jsx`:
```jsx
src="your-image-url-here"
```

### Updating Partner Logos
Replace text in `BottomNavbar.jsx` with actual logo images or SVG components.

## ✨ Recent Improvements

### Responsive Enhancements
- ✅ Fully responsive navbar (stacks on mobile)
- ✅ Mobile-optimized buttons and text sizes
- ✅ Responsive NFT card image (400px mobile, 384px desktop)
- ✅ Adaptive statistics cards with proper mobile sizing
- ✅ Responsive footer with centered mobile layout

### Visual Enhancements
- ✅ Interactive hover effects on all clickable elements
- ✅ Smooth scale animations on buttons and cards
- ✅ Shadow glow effects on gradient buttons
- ✅ Improved typography with drop shadows
- ✅ Optimized image display with proper aspect ratios

### Performance
- ✅ Optimized image loading with `object-cover`
- ✅ Efficient Tailwind CSS classes
- ✅ Fast Vite build system

## 📝 Notes

- The NFT image URL in `CentreRight.jsx` can be replaced with your own image
- Partner logos in `BottomNavbar.jsx` are currently text-based and can be replaced with actual logo images or SVG components
- All interactive elements include accessibility considerations (cursor pointers, hover states, active states)
- The website is optimized for mobile-first responsive design
- Image heights are carefully tuned for mobile visibility (400px minimum on mobile)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

### Deploy to GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts: `"deploy": "npm run build && gh-pages -d dist"`
3. Run: `npm run deploy`

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available for personal and commercial use.

---

## 🎉 Final Website Features Summary

✅ **Fully Responsive** - Works perfectly on all devices  
✅ **Modern Design** - Dark theme with purple-blue gradients  
✅ **Interactive Elements** - Hover effects and smooth animations  
✅ **Optimized Performance** - Fast loading and smooth transitions  
✅ **Clean Code** - Well-organized component structure  
✅ **Production Ready** - Ready to deploy to any platform  

**Built with ❤️ using React and Tailwind CSS**

---

*Thank you for using this NFT Marketplace template! 🚀*
