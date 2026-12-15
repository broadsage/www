/**
 * Shared Tailwind class recipes. Compose with `cn()` so call sites can extend or override.
 * Keeps interaction states (focus, overlays, fields, panels) identical across components.
 */

export const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

/** Base for text inputs, selects and field-like triggers. */
export const fieldControl = `h-10 w-full rounded-lg border border-input bg-background/80 px-3 py-2 text-sm placeholder:text-subtle-foreground transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`;

/** Floating menus, popovers and command palettes. */
export const floatingPanel = 'rounded-xl border border-border bg-popover text-popover-foreground shadow-xl';

/** Modal surfaces (dialog, alert dialog, drawer, toast). */
export const modalPanel = 'border border-border bg-card text-card-foreground shadow-2xl';

/** Full-screen scrim behind modals. */
export const overlayBackdrop = 'fixed inset-0 bg-overlay backdrop-blur-sm';

/** Top-right close button inside modal panels. */
export const dismissButton = `absolute right-4 top-4 rounded-md p-1 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer ${focusRing}`;

/** Square bordered icon button (pagination, carousel). */
export const iconButton = `inline-flex items-center justify-center border border-border hover:bg-secondary disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer ${focusRing}`;

/** Selectable list item inside floating panels. */
export const menuItem =
  'flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-left transition-colors hover:bg-primary/10 hover:text-brand cursor-pointer';
