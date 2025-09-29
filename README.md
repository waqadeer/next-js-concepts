# 🎬 Cinema Seat Booking & Frontend Concepts Learning Hub

A comprehensive **Next.js 15** project that combines a practical **cinema seat booking system** with interactive learning resources for **frontend development concepts**. Perfect for developers learning React, Next.js, and modern frontend patterns!

## 🌟 Features

### 🎯 Cinema Booking System
- **Interactive Seat Selection** - Click to select/deselect seats with visual feedback
- **Smart Pricing System** - VIP ($25), Premium ($15), Standard ($10) seat tiers
- **Real-time Updates** - Instant booking confirmation and seat status management
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Visual Theater Layout** - Realistic cinema experience with screen indicator

### 📚 Learning Resources
- **Algorithm Deep Dives** - Prime number analysis and reduce function tutorials
- **Rendering Methods Showcase** - Live examples of CSR, SSR, SSG, and ISR
- **Frontend Concepts Cheatsheet** - Comprehensive reference for modern web development
- **Interactive Demos** - Hands-on examples with performance comparisons

### 🎨 Technical Highlights
- **Next.js 15** with App Router and Turbopack
- **TypeScript** for type safety
- **Tailwind CSS** for modern, responsive styling
- **React Hooks** - useState, useCallback, useEffect patterns
- **Component Architecture** - Reusable, well-structured components

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, pnpm, yarn, or bun

### Installation & Development

```bash
# Clone the repository
git clone <your-repo-url>
cd nextjs-cinema-booking

# Install dependencies (choose one)
npm install
# or
pnpm install
# or
yarn install
# or
bun install

# Start development server
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to see the cinema booking system!

## 📖 Learning Paths

### 🎬 1. Cinema Booking App (Main Page)
Start with the main application to understand:
- React state management with hooks
- Component composition and props
- Event handling and user interactions
- Conditional rendering and dynamic styling

### 🔢 2. Algorithm Understanding
- **`/prime`** - Prime number algorithms with step-by-step explanations
- **`/reduce`** - Reduce function deep dive with practical examples

### 🎨 3. Rendering Concepts (`/rendering`)
- **CSR** - Client-Side Rendering with loading states
- **SSR** - Server-Side Rendering with timestamps  
- **SSG** - Static Site Generation for performance
- **ISR** - Incremental Static Regeneration with revalidation

### 📋 4. Reference Materials
- **`FRONTEND-CHEATSHEET.md`** - Complete concepts reference (200+ topics)
- **`QUICK-REFERENCE.md`** - One-liners and code snippets

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Main cinema booking app
│   ├── rendering/         # Rendering concepts showcase
│   │   ├── csr/          # Client-Side Rendering demo
│   │   ├── ssr/          # Server-Side Rendering demo
│   │   ├── ssg/          # Static Site Generation demo
│   │   └── isr/          # Incremental Static Regeneration
│   ├── reduce/           # Reduce function tutorial
│   └── prime/            # Prime number deep dive
├── components/           # Reusable React components
│   ├── CinemaGrid.tsx   # Theater seating layout
│   ├── SeatComponent.tsx # Individual seat rendering
│   └── BookingSummary.tsx # Booking confirmation panel
├── lib/
│   └── mockApi.ts       # Simulated backend API
└── types/
    └── seat.ts          # TypeScript type definitions
```

## 🎯 Key Learning Concepts

### React Patterns
- **State Management**: `useState`, `useCallback` for performance optimization
- **Component Composition**: Separating layout, logic, and presentation
- **Event Handling**: Interactive seat selection and booking flow
- **Conditional Rendering**: Dynamic UI based on seat status

### Next.js Features  
- **App Router**: Modern routing with nested layouts
- **Rendering Strategies**: CSR, SSR, SSG, ISR with live examples
- **Server Components**: Efficient data fetching patterns
- **Performance**: Code splitting and optimization techniques

### Algorithm Implementation
- **Prime Numbers**: Optimized algorithms with mathematical explanations
- **Array Methods**: Deep dive into `reduce()` with practical examples
- **Performance Analysis**: Big O notation and optimization strategies

## 🛠️ Technologies Used

- **Framework**: Next.js 15 with App Router & Turbopack
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS for rapid development
- **State**: React hooks (useState, useCallback, useEffect)
- **Package Managers**: npm, pnpm, yarn, bun support

## 📱 Demo Features

### Cinema Booking System
- Select multiple seats with visual feedback
- Different pricing tiers (Standard/Premium/VIP)
- Real-time price calculation
- Booking confirmation with seat summary
- Responsive design for all devices

### Interactive Learning
- Live code examples with explanations
- Performance comparisons between rendering methods
- Algorithm step-by-step breakdowns
- Comprehensive cheatsheets and references

## 🎯 Learning Outcomes

After exploring this project, you'll master:

1. **React Fundamentals** - Hooks, state management, component patterns
2. **Next.js Architecture** - App router, rendering strategies, performance
3. **TypeScript Integration** - Type safety, interfaces, best practices  
4. **Algorithm Implementation** - Prime numbers, array methods, optimization
5. **Modern CSS** - Tailwind utilities, responsive design, animations
6. **Web Performance** - Core Web Vitals, caching, optimization strategies

## 🚀 Deployment

### Deploy on Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
- **Netlify**: Connect GitHub repo for automatic deployments
- **AWS Amplify**: Full-stack deployment with backend integration
- **Railway**: Simple deployment with environment management

## 🤝 Contributing

This is a learning project! Contributions welcome:
- Add new algorithm examples
- Implement additional booking features  
- Enhance UI/UX design
- Add more rendering pattern examples
- Improve accessibility features

## 🌟 What Makes This Special

- **Practical Learning** - Real cinema booking app, not just tutorials
- **Comprehensive Coverage** - Algorithms + Frontend + Performance
- **Interactive Examples** - Live demos you can interact with
- **Modern Stack** - Latest Next.js, TypeScript, Tailwind CSS
- **Performance Focused** - Core Web Vitals and optimization techniques

## 📄 License

MIT License - Feel free to use for learning and projects!

---

**🚀 Happy Learning!** 

*Master React, Next.js, algorithms, and frontend performance through hands-on practice with a real cinema booking system!*
