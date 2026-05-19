import type { ReactNode } from "react";

export const ContentWrapper = ({ children }: { children: ReactNode}) => (
  <span className="relative inline-block group-hover/link:underline group-hover/link:underline-offset-4">
    {children}
  </span>
);