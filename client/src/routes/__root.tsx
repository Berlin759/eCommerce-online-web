import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { StoreProvider } from "@/lib/store";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

const BASE = import.meta.env.VITE_BACKEND_URL || "http://localhost:9000";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-display text-4xl">Page not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The page you're looking for has been moved or no longer exists.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center bg-ink px-6 py-3 text-xs tracking-[0.25em] uppercase text-primary-foreground hover:bg-gold hover:text-ink transition"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">Please try again or return home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="bg-ink text-primary-foreground px-5 py-2.5 text-xs tracking-[0.25em] uppercase hover:bg-gold hover:text-ink transition"
          >
            Try again
          </button>
          <a href="/" className="border border-border px-5 py-2.5 text-xs tracking-[0.25em] uppercase hover:border-gold hover:text-gold transition">
            Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "TrendVastra — Modern Indian Couture" },
      { name: "description", content: "Discover TrendVastra: luxury sarees, lehengas, kurtis and menswear. Handcrafted in India, designed for the modern connoisseur." },
      { property: "og:title", content: "TrendVastra — Modern Indian Couture" },
      { property: "og:description", content: "Discover TrendVastra: luxury sarees, lehengas, kurtis and menswear. Handcrafted in India, designed for the modern connoisseur." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "TrendVastra — Modern Indian Couture" },
      { name: "twitter:description", content: "Discover TrendVastra: luxury sarees, lehengas, kurtis and menswear. Handcrafted in India, designed for the modern connoisseur." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/eb7f0d51-9e0f-48ae-8e90-e90e33351306/id-preview-58cb18ff--0d64a8f0-ddd1-4815-857c-6d6ed0713393.lovable.app-1783071056067.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/eb7f0d51-9e0f-48ae-8e90-e90e33351306/id-preview-58cb18ff--0d64a8f0-ddd1-4815-857c-6d6ed0713393.lovable.app-1783071056067.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function MaintenancePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-lg text-center">
        <div className="mb-8">
          <span className="font-display text-8xl text-gold">✦</span>
        </div>
        <p className="eyebrow">We'll Be Back Soon</p>
        <h1 className="mt-4 font-display text-4xl md:text-5xl">Under Maintenance</h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Our online store is currently undergoing scheduled maintenance to serve you better.
          Please check back shortly.
        </p>
        <div className="gold-divider w-24 mx-auto mt-8" />
        <p className="mt-8 text-xs text-muted-foreground tracking-wider uppercase">
          TrendVastra — Modern Indian Couture
        </p>
      </div>
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const [maintenance, setMaintenance] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    fetch(`${BASE}/api/setting/single-details`)
      .then((r) => r.json())
      .then((data) => {
        if (data?.setting?.comingSoonMode) {
          setMaintenance(true);
        }
      })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <span className="font-display text-3xl text-gold">✦</span>
      </div>
    );
  }

  if (maintenance) {
    return <MaintenancePage />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <StoreProvider>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
        </div>
      </StoreProvider>
    </QueryClientProvider>
  );
}
