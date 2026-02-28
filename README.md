# Toast Notification Builder

A toast notification configuration and preview tool built with Vue 3, TypeScript, Pinia, and SCSS.

---

## Setup

```sh
npm install
npm run dev    # start dev server
npm run test   # run unit tests
npm run build  # production build
```

---

## Approach

The app is split into two panels. The left panel (ConfigurationPanel) houses all the form inputs, each bound directly to a single `configNotification` ref in Pinia. The right panel (PreviewPanel) reads from that same ref to render a live preview, fire toasts, manage presets, and export code.

Toasts are rendered in a `ToastContainer`, grouped by position into four corners. Each `ToastItem` handles its own dismiss timer and removal happens on `@after-leave` so the exit animation always completes first. Bottom corners use `flex-direction: column-reverse` so new toasts push upward naturally.

Presets are stored in and hydrated from `localStorage` via a separate `presetStore`. Loading a preset sets a one-tick `isLoadingPreset` flag so the type-watcher that auto-fills background/text colours doesn't overwrite the preset's custom colours.

Tests cover the two Pinia stores using Jest 29 + ts-jest. Stores are pure TypeScript with no DOM or component dependency, which keeps the tests fast and simple.

---

## Assumptions

- **`animation` added to `NotificationConfig`** — the spec's base interface omits it, but since animation style is a configurable option it made more sense as a class field.
- **Duration range is 1 000–10 000 ms**; checking "Persistent" emits `0`, matching the spec's `duration: 0 = persistent` contract.
- **Preset configs strip `id`** — stored as `Omit<NotificationConfig, 'id'>` so a new UUID is always assigned when triggered, avoiding collisions if the same preset fires multiple times.
