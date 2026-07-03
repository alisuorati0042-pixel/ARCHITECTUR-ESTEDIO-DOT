import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LoadingScreen from "@/components/layout/LoadingScreen";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";

const SITE_URL = "https://dot-architecture.studio";
const SITE_TITLE = "استودیو معماری DOT — طراحیِ فضاهای آینده";
const SITE_DESCRIPTION =
  "استودیو معماری DOT ویلاهای لوکس، نشانه‌های شهری تجاری و فضاهای داخلی را با تعریف نور، صداقت مصالح و دقت آرام طراحی می‌کند.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ArchitectureFirm",
  name: "DOT Architectural Studio",
  alternateName: "استودیو معماری DOT",
  description:
    "استودیو معماری لوکس؛ طراحی ویلا، ساختمان تجاری، فضای داخلی و منظر.",
  url: SITE_URL,
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4">
      <div className="reg-corners max-w-md px-8 py-12 text-center">
        <p className="tracking-widest2 text-brass-soft font-mono text-[11px]">خطای ۴۰۴</p>
        <h1 className="mt-6 font-display text-6xl font-light text-ivory">یافت نشد</h1>
        <p className="mt-4 text-sm text-ivory/60">صفحه‌ای که به دنبال آن هستید هنوز ترسیم نشده است.</p>
        <a
          href="/"
          className="mt-8 inline-block border-b border-brass pb-1 font-mono text-[11px] text-brass-soft transition-colors hover:text-brass"
        >
          ← بازگشت به خانه
        </a>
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
    <div className="flex min-h-screen items-center justify-center bg-ink px-4">
      <div className="max-w-md text-center">
        <p className="tracking-widest2 text-brass-soft font-mono text-[11px]">خطایی رخ داد</p>
        <h1 className="mt-6 font-display text-4xl font-light text-ivory">این صفحه بارگذاری نشد</h1>
        <p className="mt-4 text-sm text-ivory/60">می‌توانید دوباره تلاش کنید یا به خانه بازگردید.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-brass px-6 py-3 font-mono text-[11px] text-ink transition-colors hover:bg-brass-soft"
          >
            تلاش مجدد
          </button>
          <a
            href="/"
            className="rounded-full border border-ivory/25 px-6 py-3 font-mono text-[11px] text-ivory transition-colors hover:border-brass hover:text-brass"
          >
            بازگشت به خانه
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
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "author", content: "DOT Architectural Studio" },
      { name: "theme-color", content: "#0B0B0B" },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "DOT Architectural Studio" },
      { property: "og:url", content: SITE_URL },
      { property: "og:locale", content: "fa_IR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100..900&family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,500&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <HeadContent />
      </head>
      <body className="bg-ink text-ivory font-body">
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
      <LoadingScreen />
      <SmoothScrollProvider>
        <Navbar />
        <main>
          <Outlet />
        </main>
        <Footer />
      </SmoothScrollProvider>
    </QueryClientProvider>
  );
}
