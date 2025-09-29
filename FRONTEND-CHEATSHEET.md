# 🚀 Frontend Concepts Cheatsheet

## 📊 Data Fetching Patterns

### 🏗️ Static Data Fetching (Build Time)
- **What**: Data fetched during build process, embedded in HTML
- **When**: Content rarely changes, SEO critical
- **Example**: `getStaticProps`, `generateStaticParams`
- **Use Case**: Blog posts, product catalogs, documentation

### 🔄 Server-Side Data Fetching (Runtime)
- **What**: Data fetched on each request on the server
- **When**: Dynamic content, user-specific data
- **Example**: `getServerSideProps`, server components
- **Use Case**: Dashboards, personalized content, real-time data

### 💻 Client-Side Data Fetching (Browser)
- **What**: Data fetched after page loads using JavaScript
- **When**: Interactive features, user-triggered actions
- **Example**: `useEffect + fetch`, `useQuery`, `SWR`
- **Use Case**: Search suggestions, infinite scroll, user interactions

### 🔄 Incremental Static Regeneration (ISR)
- **What**: Static pages regenerated in background on demand
- **When**: Semi-static content that updates occasionally
- **Example**: `revalidate: 3600` (hourly updates)
- **Use Case**: E-commerce products, news articles

### 🌊 Streaming
- **What**: Send page chunks as they're ready
- **When**: Complex pages with multiple data sources
- **Example**: React Suspense, Next.js streaming
- **Use Case**: Large dashboards, progressive loading

---

## ⚡ Performance Optimization

### 🎯 Debounce
- **Concept**: Delay function execution until after specified time of inactivity
- **Use Case**: Search input, API calls, resize handlers
- **Example**: Wait 300ms after user stops typing before searching

### 🧠 useMemo
- **Concept**: Memoization - cache expensive calculations between re-renders
- **Use Case**: Heavy computations, object references in dependencies

### ⚡ useCallback
- **Concept**: Memoize function references to prevent unnecessary re-renders
- **Use Case**: Event handlers passed to child components

### 🔄 React.memo
- **Concept**: Higher-order component that memoizes component renders
- **Use Case**: Prevent re-renders when props haven't changed

### 🎨 Code Splitting
- **Concept**: Break bundle into smaller chunks loaded on demand
- **Use Case**: `React.lazy()`, dynamic imports, route-based splitting

---

## 🛠️ Package Managers & Build Tools

### 🏃 Bun
- **What**: JavaScript runtime, bundler, test runner, and package manager
- **Speed**: Fastest (written in Zig, uses JavaScriptCore)
- **Use Case**: All-in-one development tool, npm replacement

### 📦 npm
- **What**: Node Package Manager (original, most comprehensive)
- **Speed**: Slower but most stable and widely supported
- **Use Case**: Enterprise projects, maximum compatibility

### 🚀 pnpm
- **What**: Performant npm (uses hard links, shared node_modules)
- **Speed**: 2-3x faster than npm, disk space efficient
- **Use Case**: Monorepos, disk space optimization

### 🧶 Yarn
- **What**: Facebook's package manager (parallel downloads, lockfiles)
- **Speed**: Fast, good caching
- **Use Case**: Consistent installs, workspace management

---

## 🎨 Rendering Techniques

### 📱 CSR (Client-Side Rendering)
- **Process**: Browser renders everything with JavaScript
- **SEO**: Poor (requires JS execution)
- **Performance**: Slow initial load, fast navigation
- **Use Case**: SPAs, dashboards, admin panels

### 🖥️ SSR (Server-Side Rendering)
- **Process**: Server generates HTML for each request
- **SEO**: Excellent (full HTML sent)
- **Performance**: Slower server response, fast FCP
- **Use Case**: E-commerce, blogs, marketing sites

### 🏗️ SSG (Static Site Generation)
- **Process**: Pre-render pages at build time
- **SEO**: Excellent (static HTML)
- **Performance**: Fastest (CDN cacheable)
- **Use Case**: Documentation, blogs, landing pages

### 🔄 ISR (Incremental Static Regeneration)
- **Process**: SSG + background regeneration
- **SEO**: Excellent + fresh content
- **Performance**: Fast + up-to-date data
- **Use Case**: E-commerce, news sites

### 💧 Hydration
- **Concept**: Adding interactivity to server-rendered HTML
- **Process**: React "hydrates" static markup with event listeners

---

## 🎭 State Management

### 🌐 Context API
- **Concept**: React's built-in state sharing without prop drilling
- **Use Case**: Theme, auth, language - app-wide simple state

### 🏪 Redux
- **Concept**: Predictable state container with actions/reducers
- **Use Case**: Complex state logic, time-travel debugging

### ⚛️ Zustand
- **Concept**: Lightweight state management with hooks
- **Use Case**: Simple global state without boilerplate

### 🔄 SWR / React Query
- **Concept**: Server state management with caching & synchronization
- **Use Case**: API data fetching, caching, background updates

---

## 🎣 React Hooks Essentials

### 📊 useState
- **Purpose**: Add state to functional components
- **Example**: `const [count, setCount] = useState(0)`

### 🎯 useEffect
- **Purpose**: Side effects (data fetching, subscriptions, DOM manipulation)
- **Example**: `useEffect(() => { fetchData() }, [dependency])`

### 📝 useRef
- **Purpose**: Mutable reference that persists across renders
- **Use Case**: DOM access, storing mutable values without re-renders

### ⚡ useReducer
- **Purpose**: Complex state logic with predictable updates
- **Use Case**: Form handling, complex state transitions

### 🎛️ Custom Hooks
- **Purpose**: Reusable stateful logic between components
- **Example**: `useLocalStorage`, `useFetch`, `useDebounce`

---

## 🏗️ Architecture Patterns

### 📦 Component Composition
- **Concept**: Build complex UIs from simple, reusable components
- **Pattern**: Container/Presentational, Compound components

### 🎭 Render Props
- **Concept**: Share code between components using prop with function value
- **Use Case**: Logic sharing without HOCs

### 🔄 Higher-Order Components (HOC)
- **Concept**: Function that takes component and returns new component
- **Use Case**: Cross-cutting concerns, component enhancement

### 🎪 Compound Components
- **Concept**: Components that work together to form complete UI
- **Example**: `<Select.Trigger>`, `<Select.Content>`, `<Select.Item>`

---

## 🎨 Styling Approaches

### 💅 CSS-in-JS
- **Examples**: styled-components, emotion
- **Benefits**: Dynamic styling, component-scoped styles

### 🎯 Utility-First CSS
- **Example**: TailwindCSS
- **Benefits**: Rapid development, consistent design system

### 📦 CSS Modules
- **Concept**: Locally scoped CSS
- **Benefits**: No naming conflicts, component-focused styling

### 🎨 Design Systems
- **Concept**: Consistent UI components and design tokens
- **Examples**: Chakra UI, Material-UI, Ant Design

---

## 🔒 Security & Best Practices

### 🛡️ XSS Prevention
- **Method**: Sanitize user input, use `dangerouslySetInnerHTML` carefully
- **Tools**: DOMPurify, Content Security Policy

### 🔐 Authentication
- **JWT**: Stateless tokens for API authentication
- **OAuth**: Third-party authentication (Google, GitHub)
- **Session**: Server-side session management

### 🌐 CORS
- **Concept**: Cross-Origin Resource Sharing
- **Purpose**: Control which domains can access your API

---

## 📱 Responsive Design

### 🎯 Mobile-First
- **Approach**: Design for mobile, progressively enhance for desktop
- **CSS**: `min-width` media queries

### 🔄 Flexible Layouts
- **CSS Grid**: 2D layouts, complex designs
- **Flexbox**: 1D layouts, component alignment
- **Container Queries**: Style based on container size

### 📏 Viewport Units
- **vw/vh**: Viewport width/height
- **vmin/vmax**: Smallest/largest viewport dimension
- **dvh**: Dynamic viewport height (mobile browsers)

---

## 🔧 Development Tools

### 🛠️ Bundlers
- **Webpack**: Most configurable, complex setups
- **Vite**: Fast dev server, ESM-based
- **Parcel**: Zero-config, automatic optimization
- **esbuild**: Extremely fast, written in Go

### 🐛 Debugging
- **React DevTools**: Component inspection, props/state
- **Redux DevTools**: Time-travel debugging
- **Browser DevTools**: Network, Performance, Console

### 🧪 Testing
- **Unit**: Jest, Vitest - individual functions/components
- **Integration**: React Testing Library - component interactions
- **E2E**: Playwright, Cypress - full user journeys

---

## 🚀 Performance Metrics

### ⚡ Core Web Vitals
- **LCP**: Largest Contentful Paint (loading performance)
- **FID**: First Input Delay (interactivity)
- **CLS**: Cumulative Layout Shift (visual stability)

### 📊 Additional Metrics
- **FCP**: First Contentful Paint
- **TTI**: Time to Interactive
- **TTFB**: Time to First Byte

---

## 🎯 Quick Reference Commands

```bash
# Package Manager Commands
npm install package-name
pnpm add package-name
yarn add package-name
bun add package-name

# Development Servers
npm run dev
pnpm dev
yarn dev
bun dev

# Build Commands
npm run build
pnpm build
yarn build
bun run build
```

---

## 💡 Pro Tips

1. **Always optimize for Core Web Vitals** - affects SEO rankings
2. **Use TypeScript** - catches errors early, better DX
3. **Implement proper error boundaries** - graceful error handling
4. **Lazy load non-critical resources** - faster initial loads
5. **Use semantic HTML** - better accessibility and SEO
6. **Implement proper loading states** - better UX
7. **Cache API responses** - reduce server load
8. **Use proper React keys** - efficient list rendering
9. **Avoid prop drilling** - use Context or state management
10. **Monitor bundle size** - use webpack-bundle-analyzer

---

*💡 Remember: Choose the right tool for the job. Not every project needs complex state management or the latest build tool!*