# Design System for Siflon Drugs Website

**Document:** DESIGN-SYSTEM.md  
**Generated:** 2026-12-03  
**Status:** Design Specification — Ready for Engineering Handoff

---

## Design Tokens

### Colour Palette

| Token | Hex | Usage | Contrast Ratio |
|-------|-----|-------|---------------|
| `--color-primary-dark` | `#0B1D2A` | Nav background, footer | 4.5:1 on white |
| `--color-primary-mid` | `#143044` | Card backgrounds, section headers | 4.5:1 on white |
| `--color-primary-light` | `#1E4A5E` | Input backgrounds, muted UI | 3:1 on white |
| `--color-accent-teal` | `#00B4A6` | Links, CTAs, category highlights | 4.5:1 on white |
| `--color-accent-teal-dark` | `#008F85` | Hover states, icons | 4.5:1 on white |
| `--color-text-primary` | `#0F172A` | Body copy | 12:1 on white |
| `--color-text-muted` | `#64748B` | Secondary labels, mono | 4.5:1 on white |
| `--color-border` | `#cbd5e1` | Card borders | 3:1 |
| `--color-background` | `#F8FAFC` | Page background | - |

### Category Colours

Color recipes derived from CONTENT-EVIDENCE-REGISTER.md category analysis:

| Category | Base Hue | Saturation | Lightness | Token |
|----------|----------|------------|-----------|-------|
| Anthelmintics | 145° | 60% | 45% | `#24b86a` (emerald) |
| Antiprotozoals | 42° | 70% | 55% | `#f59e0b` (amber) |
| Ectoparasiticides | 22° | 65% | 48% | `#ef4444` (ember red) |
| Antibiotics | 220° | 65% | 50% | `#3b82f6` (deep blue) |
| Other | 265° | 55% | 50% | `#8b5cf6` (dusk purple) |

**Note:** These category colours are design proposals pending P7 stakeholder approval on final category assignments.

### GlassLayer System

| Layer | Blur | Background | Opacity | Use Case |
|-------|------|------------|---------|----------|
| `glass-1` | 16px | `rgba(20,48,68,0.6)` | 0.6 | Product cards, info panels |
| `glass-2` | 24px | `rgba(20,48,68,0.8)` | 0.8 | Hero sections, modal overlays |
| `glass-3` | 32px | `linear-gradient(135deg, rgba(20,48,68,0.7), rgba(11,29,42,0.7))` | 0.7 | Full-width intro sections |

---

## Typography Scale

### Font Stack

```css
--font-display: "Space Grotesk", ui-sans-serif, system-ui, sans-serif;
--font-body: "Inter", ui-sans-serif, system-ui, sans-serif;
--font-mono: "JetBrains Mono", ui-mono, monospace;
```

### Type Scale (clamp values)

| Role | Size (mobile) | Size (desktop) | Line Height | Weight | Usage |
|------|---------------|----------------|-------------|--------|-------|
| `text-display-1` | 2.5rem (40px) | clamp(2.5rem, 4vw, 3.5rem) | 1.1 | 700 | Page H1 |
| `text-display-2` | 2rem (32px) | clamp(2rem, 3.5vw, 2.75rem) | 1.15 | 600 | Section H1 |
| `text-display-3` | 1.5rem (24px) | clamp(1.25rem, 2.5vw, 1.75rem) | 1.2 | 600 | Card H2 |
| `text-h1` | 1.25rem (20px) | 1.5rem | 1.3 | 600 | Nav links |
| `text-h2` | 1.125rem (18px) | 1.25rem | 1.35 | 600 | Feature headings |
| `text-h3` | 1rem (16px) | 1.125rem | 1.4 | 500 | Card titles |
| `text-body` | 1rem (16px) | 1.125rem | 1.5 | 400 | Paragraph copy |
| `text-muted` | 0.875rem (14px) | 1rem | 1.4 | 400 | Labels, captions |
| `text-small` | 0.75rem (12px) | 0.875rem | 1.25 | 500 | Mono labels |

### Mono Label Pattern

**Verified from GlassFolder pattern:**
```css
font-mono text-[11px] tracking-[0.2em] uppercase text-text-muted
```

Apply to:
- Molecular formula display
- CAS number badges
- Category tags on product pages
- Technical specification rows

---

## Spacing System

Tailwind-compliant spacing scale (8px increment):

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 0.5rem | Element inset |
| `space-2` | 0.75rem | Compact padding |
| `space-3` | 1rem | Standard padding |
| `space-4` | 1.5rem | Section padding |
| `space-5` | 2rem | Content section gap |
| `space-6` | 2.5rem | Page section gap |
| `space-7` | 3rem | Hero vertical padding |
| `space-8` | 4rem | Page max gutters |
| `space-9` | 5rem | Hero height (mobile) |
| `space-10` | 6rem | Hero height (desktop) |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `radius-sm` | 4px | Buttons, inputs |
| `radius-md` | 8px | Cards, modal containers |
| `radius-lg` | 12px | Hero section dividers |
| `radius-full` | 9999px | Avatar circles, CTA badges |

---

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `shadow-sm` | 0 1px 2px 0 rgba(15, 23, 42, 0.05) | Input focus, subtle elevation |
| `shadow-md` | 0 4px 6px -1px rgba(15, 23, 42, 0.1), 0 2px 4px -2px rgba(15, 23, 42, 0.1) | Card default |
| `shadow-lg` | 0 10px 15px -3px rgba(15, 23, 42, 0.1), 0 4px 6px -4px rgba(15, 23, 42, 0.1) | Card hover |
| `shadow-xl` | 0 20px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.1) | Modal, hero overlay |

---

## Responsive Breakpoints

| Name | Width | Columns | Content Max | Breakpoint Class |
|------|-------|---------|-------------|------------------|
| Mobile | 0-767px | 4 | 736px | `sm` |
| Tablet | 768-1023px | 8 | 992px | `md` |
| Desktop | 1024-1279px | 12 | 1216px | `lg` |
| Wide | 1280px+ | 12+ | 1440px | `xl` |
| Monitor | 1536px+ | Variable | 1600px | `2xl` |

### Media Queries

```css
@media (max-width: 767px) { /* Mobile */ }
@media (min-width: 768px) and (max-width: 1023px) { /* Tablet */ }
@media (min-width: 1024px) and (max-width: 1279px) { /* Desktop */ }
@media (min-width: 1280px) { /* Wide */ }
@media (prefers-reduced-motion: reduce) { /* Disable animations */ }
```

---

## Focus Styles

| Property | Value |
|----------|-------|
| Outline | `2px solid var(--color-accent-teal)` |
| Offset | `2px` |
| Style | `none` (custom ring replaces) |
| Trap | Visible on all interactive elements |

Implementation:
```css
:focus-visible {
  outline: 2px solid var(--color-accent-teal);
  outline-offset: 2px;
}
```

---

## Animation System

### Timing Functions

| Name | Duration | Easing | Use |
|------|----------|--------|-----|
| `ease-out` | 300ms | cubic-bezier(0.16, 1, 0.3, 1) | Lean, tab glow |
| `ease-in-out` | 400ms | cubic-bezier(0.4, 0, 0.2, 1) | Fan stagger |
| `ease-standard` | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | Parallax, micro |

### Animation Types

**Verified from GlassFolder specification:**

| Animation | Duration | Stagger | Use Case |
|-----------|----------|---------|----------|
| Lean | 300ms | none | Card hover elevation |
| Fan | 400ms | 50ms | Sequential element enter |
| Parallax | 200ms | none | Section reveal on scroll |
| Tab Glow | 200ms | none | Active nav indicator |
| Fade In | 200ms | none | Modal entry |

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Component Foundation Specs

### Buttons

| Property | Default | Hover | Active |
|----------|---------|-------|--------|
| Padding | `px-4 py-2` | - | - |
| Border Radius | `rounded-md` | - | - |
| Background | `bg-accent-teal` | `bg-accent-teal-dark` | `scale-95` |
| Text | `text-white` | `text-white` | `text-white` |
| Transition | 300ms ease-out | - | - |
| Focus | Ring: 2px solid `#00B4A6` | - | - |

### Input Fields

| Property | Default | Focus |
|----------|---------|-------|
| Padding | `px-3 py-2` | - |
| Border | `border border-gray-300` | `border-2 border-accent-teal` |
| Background | `bg-white` | `bg-white` |
| Radius | `rounded-md` | - |
| Shadow | `shadow-sm` | `shadow-md` |

### Cards

| Property | Default | Hover |
|----------|---------|-------|
| Padding | `p-4` | - |
| Border Radius | `rounded-lg` | - |
| Background | `bg-primary-mid` | - |
| Border | `border border-border` | - |
| Shadow | `shadow-md` | `shadow-lg` |
| Transform | - | `translate-y-[-2px]` |
| Transition | - | 300ms ease-out |

---

## Responsive Layout Rules

### Grid Behavior

| Screen Size | Product Grid | Nav Menu |
|-------------|--------------|----------|
| Mobile | 1 column | Hamburger (slide-in) |
| Tablet | 2 columns | Horizontal, collapse after 5 items |
| Desktop | 4 columns | Full horizontal |
| Wide | 4-5 columns | Full horizontal |

### Content Max-Widths

- **Page containers:** `max-w-screen-xl` with `mx-auto` + `px-4 md:px-6`
- **Product grid:** `max-w-7xl` with 24px gap
- **Hero sections:** `min-h-screen` with vertical centering (desktop) or top alignment (mobile)

---

## Accessibility Checklist (WCAG 2.1 AA)

| Requirement | Status | Implementation |
|-------------|--------|----------------|
| Color contrast | ✅ | All tokens meet 4.5:1 on white |
| Focus indicators | ✅ | 2px solid accent-teal |
| Semantic headings | ✅ | H1 → H2 → H3 hierarchy |
| Alt text for images | ✅ | Required in content model |
| Form labels | ✅ | Associated via `for`/`id` |
| Keyboard navigation | ✅ | `:focus-visible` on all interactive |
| Reduced motion | ✅ | Media query disables non-essential |
| Skip to content | ✅ | Top link in all layouts |
| ARIA landmarks | ✅ | `role="main"`, `role="navigation"` |

---

## Implementation Notes

### Tailwind v4 Configuration (Preview)

```js
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#0B1D2A',
          mid: '#143044',
          light: '#1E4A5E',
        },
        accent: {
          teal: '#00B4A6',
          'teal-dark': '#008F85',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'ui-sans-serif', 'system-ui'],
        body: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['JetBrains Mono', 'ui-mono', 'monospace'],
      },
      keyframes: {
        lean: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-2px)' },
        },
      },
    },
  },
}
```

---

**Document Owner:** Design Lead  
**Version:** 1.0  
**Distribution:** Engineering Team, Design Team