// Entry point for the single-file build (scripts/build-single-html.mjs).
// Renders the same pages and components as the Next.js app, with hash routing
// (index.html#/about) so the whole site runs from one index.html with no server.
import { useEffect, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { ChakraProvider } from "@chakra-ui/react";
import theme from "@/theme";
import Background from "@/components/Background";
import { siteConfig } from "@/config/site";
import Home from "@/app/page";
import About from "@/app/about/page";
import Projects from "@/app/projects/page";
import Skills from "@/app/skills/page";
import Achievements from "@/app/achievements/page";
import Contact from "@/app/contact/page";
import NotFound from "@/app/not-found";
import { usePathname } from "./shims/next-navigation";

declare global {
  interface Window {
    /** The resume PDF, embedded by the build script as base64. */
    __RESUME_PDF__?: string;
  }
}

const routes: Record<string, ComponentType> = {
  "/": Home,
  "/about": About,
  "/projects": Projects,
  "/skills": Skills,
  "/achievements": Achievements,
  "/contact": Contact,
};

// Same job as Chakra's <ColorModeScript>: apply the saved light/dark mode before the first paint.
const COLOR_MODE_KEY = "chakra-ui-color-mode";
const mode = localStorage.getItem(COLOR_MODE_KEY) === "light" ? "light" : theme.config.initialColorMode;
document.documentElement.dataset.theme = mode;
document.documentElement.style.colorScheme = mode;

// Point "Download Resume" at the embedded PDF, so it works offline too.
if (window.__RESUME_PDF__) {
  const bytes = Uint8Array.from(atob(window.__RESUME_PDF__), (ch) => ch.charCodeAt(0));
  (siteConfig as { resumeUrl: string }).resumeUrl = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
}

function App() {
  const path = usePathname();
  const Page = routes[path] ?? NotFound;

  // New page starts at the top, like a Next.js navigation.
  // Block body on purpose: newer browsers return a Promise from scrollTo, and React
  // would treat a returned value as a cleanup function.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  return (
    <ChakraProvider theme={theme}>
      <Background />
      <Page key={path} />
    </ChakraProvider>
  );
}

// Old-style links like index.html#about are treated as #/about.
if (window.location.hash && !window.location.hash.startsWith("#/")) {
  window.location.replace(`#/${window.location.hash.slice(1)}`);
}

createRoot(document.getElementById("root")!).render(<App />);
