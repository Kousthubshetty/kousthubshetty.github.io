import { extendTheme, type ThemeConfig } from "@chakra-ui/react";
import { siteConfig } from "@/config/site";

const c = siteConfig.colors;

const config: ThemeConfig = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

const theme = extendTheme({
  config,
  fonts: {
    heading: `'Space Grotesk', 'Inter', sans-serif`,
    body: `'Inter', -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif`,
    mono: `'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace`,
  },
  colors: {
    brand: {
      50: "#FFF8E7",
      100: "#FEECC0",
      200: "#FDD889",
      300: "#F6A623",
      400: c.accentHover,
      500: c.accent,
      600: "#C77A0A",
      700: "#A66308",
      800: "#854E06",
      900: "#6B3F05",
    },
  },
  styles: {
    global: {
      // Colour tokens. Dark is the default; Chakra sets data-theme="light" on <html> in light mode.
      ":root": {
        "--accent": "#38B2AC",
        "--bg": "#0B0E14",
        "--text": "#E6E9F0",
        "--text-2": "#9AA4B8",
        "--fg": "255 255 255", // used as rgb(var(--fg) / alpha) for tints and hairlines (space-separated: Chakra splits commas)
        "--tag": "226 232 240",
        "--border": "#2A3247",
        "--border-2": "#303A49",
        "--surface": "#141B26",
        "--input": "#0E1520",
        "--nav-bg": "rgba(26, 32, 44, 0.8)",
        "--nav-active": "#2D3748",
        "--title-grad": "linear-gradient(90deg, #7FFFD4 0%, #A78BFA 25%, #38BDF8 50%, #A78BFA 75%, #7FFFD4 100%)",
        "--c-blue": "144 205 244",
        "--c-purple": "214 188 250",
        "--c-orange": "251 211 141",
        "--c-teal": "129 230 217",
        "--c-red": "254 178 178",
      },
      'html[data-theme="light"]': {
        "--bg": "#F5F7FA",
        "--text": "#1A202C",
        "--text-2": "#4A5568",
        "--fg": "15 23 42",
        "--tag": "45 55 72",
        "--border": "#E2E8F0",
        "--border-2": "#CBD5E0",
        "--surface": "#FFFFFF",
        "--input": "#F7FAFC",
        "--nav-bg": "rgba(255, 255, 255, 0.8)",
        "--nav-active": "#E2E8F0",
        "--title-grad": "linear-gradient(90deg, #0D9488 0%, #7C3AED 25%, #0284C7 50%, #7C3AED 75%, #0D9488 100%)",
        "--c-blue": "43 108 176",
        "--c-purple": "107 70 193",
        "--c-orange": "192 86 33",
        "--c-teal": "40 94 97",
        "--c-red": "197 48 48",
      },
      html: { bg: "var(--bg)", scrollBehavior: "smooth", transition: "background 0.3s" },
      // Transparent so the fixed background layer shows through.
      body: { bg: "transparent", color: c.textPrimary },
      "::-webkit-scrollbar": { width: "6px" },
      "::-webkit-scrollbar-track": { bg: "var(--bg)" },
      "::-webkit-scrollbar-thumb": { bg: c.borderColor, borderRadius: "3px" },
      "@keyframes drift1": {
        "0%": { transform: "translate(0px) scale(1)" },
        "100%": { transform: "translate(60px, 40px) scale(1.1)" },
      },
      "@keyframes drift2": {
        "0%": { transform: "translate(0px) scale(1)" },
        "100%": { transform: "translate(-40px, -30px) scale(1.08)" },
      },
      "@keyframes fadeInUp": {
        "0%": { opacity: 0, transform: "translateY(16px)" },
        "100%": { opacity: 1, transform: "translateY(0)" },
      },
      "@keyframes pulse": {
        "0%, 100%": { opacity: 1 },
        "50%": { opacity: 0.4 },
      },
      "@keyframes promptBlink": { "50%": { opacity: 0 } },
      "@keyframes iconIn": {
        "0%": { opacity: 0, transform: "translateY(-20px)" },
        "100%": { opacity: 1, transform: "translateY(0)" },
      },
      "@keyframes typing": { "0%": { width: 0 } },
      "@keyframes bounce": {
        "0%, 60%, 100%": { transform: "translateY(0)" },
        "30%": { transform: "translateY(-4px)" },
      },
      "@keyframes shine": { "100%": { backgroundPosition: "300% center" } },
      "@media (prefers-reduced-motion: reduce)": {
        "*, *::before, *::after": {
          animationDuration: "0.01ms !important",
          animationIterationCount: "1 !important",
          transitionDuration: "0.01ms !important",
        },
      },
    },
  },
  components: {
    Button: {
      variants: {
        accent: {
          bg: c.accent,
          color: "#0B0E14",
          fontFamily: "mono",
          fontWeight: 500,
          _hover: { bg: c.accentHover },
          transition: "background 0.2s",
        },
        outlineMono: {
          border: "1px solid",
          borderColor: c.borderColor,
          color: c.textPrimary,
          fontFamily: "mono",
          fontWeight: 500,
          _hover: { bg: "rgb(var(--fg) / 0.08)" },
        },
        ghost: {
          color: c.textSecondary,
          _hover: { bg: "rgb(var(--fg) / 0.08)", color: c.textPrimary },
        },
      },
    },
  },
});

export default theme;
