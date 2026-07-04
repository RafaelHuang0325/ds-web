import { SiteBackdrop } from "./SiteBackdrop";

/** Fixed site-wide atmospheric layer — sections sit above with translucent tints */
export function BackdropProvider() {
  return <SiteBackdrop variant="global" fixed />;
}
