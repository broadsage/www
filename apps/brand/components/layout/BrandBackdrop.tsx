/**
 * Decorative Broadsage canvas for the brand site: three fixed crimson glows and a dot grid.
 * Rendered as its own fixed layer (instead of `background-attachment: fixed`) so it is
 * GPU-composited, smooth on scroll and supported on iOS Safari.
 */
export default function BrandBackdrop() {
  return <div aria-hidden="true" className="brand-backdrop" />;
}
