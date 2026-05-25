"use client"

import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  
  return (
    <>
      <footer className={`px-8 text-center border-t border-(--color-border) text-[0.9rem] text-(--color-text-muted) ${pathname === "/cv" ? "max-md:pb-22 pt-12" : "py-12"}`}>
        <p>&copy; {new Date().getFullYear()} { /* enter your name here */ }</p>
      </footer>
    </>
  );
}
