# Home page spec (reference: sidharthgrover.com, desktop 1440px)

Layout and styling are copied from the reference. All content comes from `src/config/site.ts`.
Values below are from `getComputedStyle()` on the live site.

## Tokens
- Page bg `#0B0E14`, text `#E6E9F0`, muted `#9AA4B8`, faint `rgba(255,255,255,.48)`
- Border `#2A3247`, teal `#38B2AC` (Chakra teal.400), amber accent `#E8930C`
- Fonts: Inter (body), Space Grotesk (headings), JetBrains Mono (labels, buttons, terminal)
- Container: 1068px content width, centered

## Background (fixed, z 0)
Two absolutely positioned blobs, `filter: blur(60px)`:
- 737px circle `radial-gradient(circle, rgba(99,102,241,.14), transparent 70%)`, top -200 left -150, `drift1 28s ease-in-out infinite alternate` (translate 60px,40px scale 1.1)
- 600px circle `radial-gradient(circle, rgba(6,182,212,.10), transparent 70%)`, bottom -150 right -100, `drift2 35s ...` (translate -40px,-30px scale 1.08)

## Navbar (fixed, 64px)
bg `rgba(26,32,44,.8)`, `backdrop-filter: saturate(1.6) blur(12px)`, shadow `0 1px 2px rgba(0,0,0,.05)`.
Inner max-width 1000px, centered. Links Inter 19.2px/400, padding 4px 12px, radius 6px.
Active: color teal.400, bg `#2D3748`. Right side: 16px teal dot, moon toggle. No logo.

## Hero (2 columns, 506px each, gap 56px; starts 80px below nav)
Left column:
- Terminal: JetBrains Mono 14px, bg `#0B0E14`, 1px `#2A3247`, radius 6px, padding 8px 16px; path in amber
- Avatar 128px circle, 2px teal.400 border; status line 12px/500 muted with 8px teal dot `#2AA79B` (pulse); location 12px with pin icon
- Lead line: Inter 24px/400 muted
- H1: Space Grotesk 48px/700, lh 1.06, ls -0.96px; accent phrase amber, then "."
- Bio: Inter 18px, lh 29.25px, muted, bold spans `#E6E9F0` 700
- Focus chips: bg `rgba(255,255,255,.04)`, 1px `#2A3247`, radius 6px, padding 8px 12px;
  title JetBrains Mono 12px/600 uppercase ls .96px; subtitle Inter 12px muted
- Buttons (40px tall, JetBrains Mono 16px/500, radius 6px, padding 0 16px):
  primary bg amber text `#0B0E14` with download icon; secondary 1px `#2A3247` with external icon

Right column: chat card (UI only, assistant not wired up yet)
- 560px tall, bg `rgba(255,255,255,.04)`, 1px `rgba(255,255,255,.1)`, radius 16px
- Header bg `rgba(255,255,255,.06)`, padding 12px 16px; 32px teal bot avatar with green dot; title 14px/700; "Live" 12px/500 `#48BB78`
- Greeting bubble 14px lh 22.75px, `rgba(255,255,255,.92)`, bg `rgba(255,255,255,.08)`, radius 12px
- Suggestions: 12px `rgba(255,255,255,.48)`, bg `rgba(255,255,255,.06)`, 1px `rgba(255,255,255,.1)`, radius 8px, padding 8px 12px, 44px tall
- Input 14px, radius 12px; send button 44px teal.400 radius 12px

## Featured box (full width, mt ~48px)
bg `linear-gradient(145deg, rgba(255,255,255,.05), rgba(255,255,255,.01))`, 1px `rgba(255,255,255,.08)`,
4px left border teal.400, radius 12px, padding 20px.
- Title Inter 18px/800 teal.400; bullet list Inter 16px/500, 18px row gap; "NEW" badge green
- "Recent" heading Space Grotesk 24px/800 ls -.48px; subtitle JetBrains Mono 14px faint
- 2-column cards: bg `rgba(255,255,255,.02)`, 1px `rgba(255,255,255,.08)`, radius 12px, padding 16px;
  date mono 12px/500 faint; tags 9.6px/700 uppercase bg `rgba(226,232,240,.16)` radius 2px;
  title 14px/700 white; desc 12px/500 faint

## Timeline list (reference "Live from the radar")
Heading Space Grotesk 24px/800 + right link teal 14px/600; centered subtitle 14px `rgba(255,255,255,.64)`.
Rows: 1px `#2A3247`-ish border, radius 6px, padding 12px 16px; date mono 12px; title Inter 20px/600 teal.400, centered.

## Footer
1px top border `#2D3748`, 81px tall. Mono mark with amber ">", copyright Inter 14px `#718096`, icon links 32px.

## Behaviours
- Hero entrance `fadeInUp` (16px, opacity) once on load; respect reduced motion
- Status dot pulse (opacity 1 → .4)
- Nav active link highlight by route
- Responsive: hero stacks below 992px; nav collapses to menu below 768px; cards stack on mobile
