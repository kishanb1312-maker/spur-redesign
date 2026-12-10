# Spur Design System

shadcn/ui (radix-nova, Tailwind v4) re-skinned to match the live Spur app (use.spurnow.com),
plus a live showcase page of every component.

## Run

```bash
npm install
npm run dev
```

## What differs from stock shadcn

Components keep shadcn defaults: sizes, radius (`--radius: 0.625rem`), shadows, spacing and animation.
Colours follow BoardUI (boardui.com); typography (Geist) and channel colours come from Spur.

**Theme** (`src/index.css`): BoardUI's light and dark colour values (Tailwind neutral, blue, lime, rose, amber scales).
- Font: Geist Variable, tighter tracking on h1 to h3.
- Primary blue-600 `oklch(54.6% .245 262.881)` with a blue-500 → 600 gradient (`--primary-from`), plus `--primary-hover`, `--primary-text`, `--primary-soft`.
- Page white, surfaces and borders from pure neutral greys (`#f7f7f7`, `#ebebeb`); dark mode on `#121212`.
- Status sets: `success`, `warning`, `destructive`, each with `-soft` (fill) and `-text` (ink).
- Channel colours: `whatsapp`, `instagram`, `facebook`, `livechat`. Inbox bubble colours.

**Colour-only variants added** (`src/components/ui`). They change colour classes only; no size or shape changes.
- Button: `soft` (BoardUI ghost), `success`. `default` and `destructive` use BoardUI's top-to-bottom gradient.
- Badge: `info`, `success`, `warning`, `danger`, `neutral`, `whatsapp`, `instagram`, `facebook`, `livechat`.
- Alert: `info`, `success`, `warning`.
- Bubble: `inbound`, `outbound`, `whatsapp`, `instagram`.

## Showcase

`src/App.tsx` + `src/showcase/*`: Foundations, Actions, Forms, Feedback, Overlays, Navigation, Data display, Inbox & chat.
Theme switch (light/dark) in the header. ⌘K opens the command palette.
