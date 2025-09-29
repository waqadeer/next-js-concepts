# 🎯 Quick Frontend Concepts Reference

## One-Liner Definitions

| Concept | Definition | Use Case |
|---------|------------|----------|
| **Debounce** | Delay function execution until after inactivity period | Search inputs, API calls, resize handlers |
| **Throttle** | Limit function execution to once per time interval | Scroll events, button clicks, animations |
| **useMemo** | Memoization - cache expensive calculations between renders | Heavy computations, object references |
| **useCallback** | Memoize function references to prevent re-renders | Event handlers passed to children |
| **Context API** | React's built-in state sharing without prop drilling | Theme, auth, language - simple global state |
| **Hydration** | Adding interactivity to server-rendered static HTML | SSR/SSG to interactive React apps |
| **Code Splitting** | Break bundle into chunks loaded on demand | Reduce initial bundle size, lazy loading |
| **Tree Shaking** | Remove unused code from final bundle | Optimize bundle size |
| **Critical Rendering Path** | Steps browser takes to render page | Optimize loading performance |
| **Reconciliation** | React's process of updating DOM efficiently | Virtual DOM diffing algorithm |

## Package Managers Precise Definitions

| Tool | What It Actually Is | Primary Strength |
|------|-------------------|------------------|
| **Bun** | JavaScript runtime + bundler + test runner + package manager | All-in-one tool, fastest execution |
| **npm** | Node Package Manager, original JS package registry client | Most comprehensive, maximum compatibility |
| **pnpm** | Performant npm using hard links and content-addressable storage | Disk space efficiency, monorepo support |
| **Yarn** | Facebook's package manager with parallel downloads & workspaces | Consistent installs, workspace management |

## Data Fetching Quick Reference

```javascript
// Static (Build Time) - SSG
export async function getStaticProps() {
  const data = await fetchAtBuildTime();
  return { props: { data } };
}

// Server-Side (Per Request) - SSR  
export async function getServerSideProps() {
  const data = await fetchOnEachRequest();
  return { props: { data } };
}

// Client-Side (Browser)
useEffect(() => {
  fetchDataInBrowser().then(setData);
}, []);

// ISR (Background Regeneration)
export async function getStaticProps() {
  return {
    props: { data: await fetchData() },
    revalidate: 3600 // 1 hour
  };
}
```

## Performance Optimization Snippets

```javascript
// Debounce Hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

// Memoization
const expensiveValue = useMemo(() => 
  heavyComputation(data), [data]
);

const memoizedCallback = useCallback(() => 
  doSomething(a, b), [a, b]
);

// Component Memoization
const MemoizedComponent = React.memo(Component);
```

## Core Web Vitals Thresholds

| Metric | Good | Needs Improvement | Poor |
|--------|------|-------------------|------|
| **LCP** (Largest Contentful Paint) | ≤ 2.5s | 2.5s - 4.0s | > 4.0s |
| **FID** (First Input Delay) | ≤ 100ms | 100ms - 300ms | > 300ms |
| **CLS** (Cumulative Layout Shift) | ≤ 0.1 | 0.1 - 0.25 | > 0.25 |

## Common Patterns

```javascript
// Error Boundary
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    return this.props.children;
  }
}

// Custom Hook Pattern
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue];
}
```