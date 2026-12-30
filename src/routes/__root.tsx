import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppWidget } from "@/components/site/WhatsAppWidget";
import { TripDrawer } from "@/components/site/TripDrawer";
import { Toaster } from "@/components/ui/sonner";
import { CurrencyProvider } from "@/lib/currency";
import { TripProvider } from "@/lib/trip";
import { LOGO } from "@/lib/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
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
      {
        title:
          "Travel Africa Agency - Southern Africa Tours & Safaris | Zimbabwe, Zambia, Botswana",
      },
      {
        name: "description",
        content:
          "Experience authentic African adventures with Travel Africa Agency. Expert-guided safaris, Victoria Falls tours, cultural experiences, and luxury accommodations across Zimbabwe, Zambia, and Botswana.",
      },
      {
        name: "keywords",
        content:
          "African safari, Victoria Falls, Zimbabwe tours, Zambia safaris, Botswana wildlife, Hwange National Park, Mana Pools, Chobe National Park, travel agency, safari packages, adventure travel",
      },
      { name: "author", content: "Travel Africa Agency" },
      {
        property: "og:title",
        content: "Travel Africa Agency - Southern Africa Tours & Safaris",
      },
      {
        property: "og:description",
        content:
          "Experience authentic African adventures with expert-guided safaris, Victoria Falls tours, and cultural experiences across Zimbabwe, Zambia, and Botswana.",
      },
      { property: "og:url", content: "https://www.travelafrica.co.zw/" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/logo.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Travel Africa Agency - Southern Africa Tours & Safaris",
      },
      {
        name: "twitter:description",
        content:
          "Experience authentic African adventures with expert-guided safaris, Victoria Falls tours, and cultural experiences across Zimbabwe, Zambia, and Botswana.",
      },
      { name: "twitter:image", content: "/logo.jpg" },
      { name: "theme-color", content: "#2980B9" },
      { name: "application-name", content: "Travel Africa Agency" },
      { name: "mobile-web-app-capable", content: "yes" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", type: "image/jpeg", href: LOGO },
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-blue-deep focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <CurrencyProvider>
        <TripProvider>
          <MotionConfig reducedMotion="user">
            <div className="min-h-screen flex flex-col font-sans text-dark bg-white">
              <Header />
              <main id="main-content" className="flex-1 scroll-mt-24">
                {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
                <Outlet />
              </main>
              <Footer />
            </div>
            <TripDrawer />
            <WhatsAppWidget />
            <Toaster position="bottom-center" />
          </MotionConfig>
        </TripProvider>
      </CurrencyProvider>
    </QueryClientProvider>
  );
}
