"use client";

import { AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function AnimatePresenceWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  return (
    <AnimatePresence mode="wait">
      <div key={pathname} className="flex-1 flex flex-col">
        {children}
      </div>
    </AnimatePresence>
  );
}
