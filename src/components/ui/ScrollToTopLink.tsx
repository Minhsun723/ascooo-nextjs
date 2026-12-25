"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { markScrollResetForNextNavigation } from "@/lib/scroll";

type ScrollToTopLinkProps = Omit<ComponentProps<typeof Link>, "scroll" | "onNavigate">;

export function ScrollToTopLink(props: ScrollToTopLinkProps) {
  return <Link {...props} scroll={false} onNavigate={markScrollResetForNextNavigation} />;
}
