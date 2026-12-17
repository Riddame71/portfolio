import { ViewTransition, type ReactNode } from "react";

/**
 * Directional page transition. Links tagged with transitionTypes
 * ["nav-forward"] / ["nav-back"] slide content; everything else is instant.
 * Must wrap each page (not the layout) so enter/exit fire on navigation.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <div>{children}</div>
    </ViewTransition>
  );
}
