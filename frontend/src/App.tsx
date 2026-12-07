import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import Head from "./components/Head";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

const LazyToaster = lazy(() =>
  import("@/components/ui/sonner").then(m => ({ default: m.Toaster }))
);
const LazyTrpcProvider = lazy(() => import("@/components/TrpcProvider"));
const LazyAdmin = lazy(() => import("@/pages/Admin"));
const LazyNotFound = lazy(() => import("@/pages/NotFound"));
const LazyServicesPage = lazy(() =>
  import("./pages/PublicPages").then(m => ({ default: m.ServicesPage }))
);
const LazyWorkPage = lazy(() =>
  import("./pages/PublicPages").then(m => ({ default: m.WorkPage }))
);
const LazyProjectDetail = lazy(() =>
  import("./pages/PublicPages").then(m => ({ default: m.ProjectDetail }))
);
const LazyProductsPage = lazy(() =>
  import("./pages/PublicPages").then(m => ({ default: m.ProductsPage }))
);
const LazyProductDetail = lazy(() =>
  import("./pages/PublicPages").then(m => ({ default: m.ProductDetail }))
);
const LazyBlogPage = lazy(() =>
  import("./pages/PublicPages").then(m => ({ default: m.BlogPage }))
);
const LazyBlogDetail = lazy(() =>
  import("./pages/PublicPages").then(m => ({ default: m.BlogDetail }))
);

function AdminRoute() {
  return (
    <Suspense fallback={null}>
      <LazyTrpcProvider>
        <LazyAdmin />
      </LazyTrpcProvider>
    </Suspense>
  );
}

function DeferredToaster() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const activate = () => setReady(true);

    if (!isMobile) {
      activate();
      return;
    }

    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    let timerId: ReturnType<typeof globalThis.setTimeout> | undefined;
    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(activate, { timeout: 1500 });
    } else {
      timerId = globalThis.setTimeout(activate, 1200);
    }

    win.addEventListener("pointerdown", activate, {
      once: true,
      passive: true,
    });
    win.addEventListener("focusin", activate, { once: true, passive: true });
    return () => {
      if (
        idleId !== undefined &&
        typeof win.cancelIdleCallback === "function"
      ) {
        win.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) globalThis.clearTimeout(timerId);
      win.removeEventListener("pointerdown", activate);
      win.removeEventListener("focusin", activate);
    };
  }, []);

  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <LazyToaster />
    </Suspense>
  );
}

function Router() {
  return (
    <Suspense fallback={null}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services" component={LazyServicesPage} />
        <Route path="/work" component={LazyWorkPage} />
        <Route path="/work/:slug" component={LazyProjectDetail} />
        <Route path="/products" component={LazyProductsPage} />
        <Route path="/products/:slug" component={LazyProductDetail} />
        <Route path="/blog" component={LazyBlogPage} />
        <Route path="/blog/:slug" component={LazyBlogDetail} />
        <Route path="/admin" component={AdminRoute} />
        <Route path="/404" component={LazyNotFound} />
        <Route component={LazyNotFound} />
      </Switch>
    </Suspense>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark" switchable>
        <Head />
        <DeferredToaster />
        <Router />
      </ThemeProvider>
    </ErrorBoundary>
  );
}
