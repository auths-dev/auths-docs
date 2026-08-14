# Auths Documentation Design Language

## Design thesis

Auths documentation should feel like calm authority: exact without being
clinical, serious without being forbidding, and powerful without exposing the
reader to machinery before it matters.

The visual system combines:

- warm editorial surfaces for explanation;
- deep green for trustworthy actions and structural depth;
- restrained amber for custody, boundaries, and attention;
- monospace micro-labels for commitments and machine facts; and
- generous spacing that makes progressive disclosure visible.

## Principles

### Lead with the protected outcome

Pages begin with what the reader will make safe, not the crate, protocol, or
primitive they must learn.

### One vocabulary at every depth

The landing page, guide, SDK reference, architecture page, and receipt view use
the same nouns and outcomes. Increased depth adds facts rather than renaming
the system.

### Make boundaries visible

Trust, disclosure, retry, and exact-effect boundaries receive consistent
visual treatment. Security-critical information is never hidden in an
accordion or represented only by color.

### Machine facts look different from explanation

Human explanation uses the sans-serif text system. Paths, commitments, stable
codes, versions, and state labels use monospace treatment and stronger
structure.

### Quiet confidence

Avoid glowing gradients, glass dashboards, giant terminal screenshots, busy
network diagrams, and decorative cryptography. The design should look mature
before it looks futuristic.

## Tokens

### Color

| Token | Value | Use |
| --- | --- | --- |
| Paper | `#f7f5ef` | Primary reading background |
| Surface | `#fffef9` | Cards, receipts, bounded examples |
| Ink | `#171d1a` | Primary copy |
| Ink soft | `#48524d` | Supporting copy |
| Forest | `#143d32` | Primary action and authority structure |
| Forest deep | `#0d2b24` | Architecture/depth sections |
| Mint | `#a8ddcb` | Verified, safe continuation, positive state |
| Amber | `#d99039` | Attention, boundary, custody, controlled disclosure |

Color never carries outcome meaning alone. Every status also uses a distinct
word, shape, or placement.

### Typography

- Sans: Geist, with system fallback.
- Mono: Geist Mono, with system monospace fallback.
- Headlines: medium weight, tightly tracked, short lines.
- Body: 15–19px depending on page depth, at least 1.6 line height.
- Machine labels: 8–11px uppercase with bounded letter spacing.

### Shape and elevation

- Small radius: controls and inline state.
- Medium radius: guide blocks and outcome cards.
- Large radius: major product projections.
- Shadows are quiet and sparse; borders do most structural work.

## Core components

### Authority projection

A dark, bounded object showing action, actor, time/use bounds, commitment, and
the create/delegate/execute/verify flow. It teaches the product without posing
as a live admin dashboard.

### Outcome card

One audience, one protected outcome, one next action. Cards do not become a
feature grid.

### Code group

Rust, TypeScript, and Python occupy one semantic position. Selecting a language
updates every group on the page. The selected tab is keyboard accessible and
copy actions have a visible confirmation.

### Guide step

A numbered section with one action, supporting explanation, an executable-code
position, and any boundary warning required at that moment.

### Receipt summary

A human-safe operational view. Raw bytes, action bodies, credentials, and full
disclosure do not appear by default.

### Failure path

Denied, rejected, indeterminate, and recoverable remain separate. Copy states
the safe next action instead of merely coloring the card red or yellow.

## Layout

- Landing pages use a centered 1180px shell and outcome-led sections.
- Technical pages use a left navigation rail, a readable 700–760px content
  measure, and an optional right outline.
- Below tablet width, rails disappear and content becomes a single column.
- Code remains horizontally scrollable; the page itself never scrolls
  sideways.

## Accessibility baseline

- Full keyboard operation for navigation, tabs, and copy controls.
- Visible focus states in the final iteration.
- WCAG AA contrast as a minimum.
- No instruction depends on hover, motion, or color alone.
- Reduced-motion preferences disable nonessential movement.
- Landmark, heading, tab, and status semantics are explicit.

The full browser and assistive-technology qualification belongs to AP-SPEC-040;
the prototype must nevertheless avoid knowingly creating inaccessible patterns.
