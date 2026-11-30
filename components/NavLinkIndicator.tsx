"use client";

import { Loader2 } from "lucide-react";
import { useLinkStatus } from "next/link";

export const NavLinkIndicator = ({ className = "" }: { className?: string }) => {
  const { pending } = useLinkStatus();

  if (!pending) return null;

  return <Loader2 className={`size-4 shrink-0 animate-spin ${className}`} />;
};
