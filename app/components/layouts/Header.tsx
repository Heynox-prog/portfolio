"use client";

import { useEffect, useState, useRef } from "react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const sections = ["home", "competences", "services", "projets", "cv"];
  const [active, setActive] = useState("home");

  const refs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const underlineRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id);
          }
        },
        {
          rootMargin: "-40% 0px -50% 0px",
        },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const el = refs.current[active];
    const underline = underlineRef.current;

    if (!el || !underline) return;

    const { offsetLeft, offsetWidth } = el;

    underline.style.transform = `translateX(${offsetLeft}px)`;
    underline.style.width = `${offsetWidth}px`;
  }, [active]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
  });

  const navitems = [
    { id: "home", label: "Accueil" },
    { id: "competences", label: "Compétences" },
    { id: "services", label: "Services" },
    { id: "projets", label: "Projets" },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const pathname = usePathname();

  return (
    <>
      <header className="w-full bg-(--color-bg) fixed z-50">
        <div className="flex justify-between max-w-300 mx-auto px-8 py-5 relative max-md:px-4">
          <div
            className="md:hidden flex items-center"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <button className="md:hidden max-md:block cursor-pointer w-8 h-5 relative">
              <span
                className={`block w-full h-px bg-(--color-text) absolute top-0 transition-all duration-200 ${isMenuOpen ? "top-1/2 rotate-45 origin-center" : ""}`}
              ></span>
              <span
                className={`block w-full h-px bg-(--color-text) absolute tranition-all duration-300 ${isMenuOpen ? "top-1/2 rotate-135 origin-center" : "top-full"}`}
              ></span>
              <span
                className={`block w-full h-px bg-(--color-text) absolute tranition-all duration-200 ${isMenuOpen ? "opacity-0" : ""}`}
              ></span>
            </button>
          </div>
          <nav className={`relative flex gap-5 max-md:hidden`}>
            {navitems.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                ref={(el) => {
                  refs.current[item.id] = el;
                }}
                className="text-[1.25rem] relative"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/cv" className={`relative text-[1.25rem] w-max ${pathname === "/cv" ? 'before:absolute before:content-[""] before:-bottom-2 before:left-0 before:h-1 before:w-full before:bg-(--color-accent)' : ''}`} >CV</Link>
            <Link href="/contact" className={`relative text-[1.25rem] w-max ${pathname === "/contact" ? 'before:absolute before:content-[""] before:-bottom-2 before:left-0 before:h-1 before:w-full before:bg-(--color-accent)' : ''}`} >Contact</Link>
            <span
              ref={underlineRef}
              className={`absolute -bottom-2 left-0 h-1 bg-(--color-accent) transition-all duration-300 ease-out ${pathname !== "/" ? "hidden" : ""}`}
              style={{ width: 0, transform: "translateX(0px)" }}
            />
          </nav>
          <div>
            {mounted && (
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Toggle theme"
              >
                {" "}
                {theme === "dark" ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-yellow-500"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    {" "}
                    <path
                      fillRule="evenodd"
                      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                      clipRule="evenodd"
                    />{" "}
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-gray-500"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    {" "}
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />{" "}
                  </svg>
                )}{" "}
              </button>
            )}
          </div>
        </div>
      </header>
      <div
        className={`${isMenuOpen ? "fixed top-0 left-0 w-screen h-screen bg-[rgba(0,0,0,0.45)] z-10" : "hidden"}`}
        onClick={() => setIsMenuOpen(false)}
      ></div>
      <nav
        className={`md:hidden fixed top-19 left-0 bg-(--color-bg) flex flex-col gap-5 px-8 py-5 z-100 w-3/4 h-screen transition-all duration-200 border-r-6 border-(--color-border) ${isMenuOpen ? "opacity-100 translate-x-0 pointer-events-auto" : "opacity-0 -translate-x-full pointer-events-none"}`}
      >
        {navitems.map((item) => (
          <Link
            key={item.id}
            href={pathname === "/" ? `#${item.id}` : `/#${item.id}`}
            className="text-[1.25rem] relative group"
            onClick={() => {setIsMenuOpen(false)}}
          >
            <span className="opacity-0 transition-all duration-500 group-hover:opacity-100">»</span>
            <span className="absolute left-0 transition-all duration-500 group-hover:translate-x-5">{item.label}</span>
          </Link>
        ))}
        <hr />
        <Link href="/cv" className={`relative text-[1.25rem] w-max ${pathname === "/cv" ? 'before:absolute before:content-[""] before:-bottom-2 before:left-0 before:h-1 before:w-full before:bg-(--color-accent)' : ''}`} >CV</Link>
        <Link href="/contact" className={`relative text-[1.25rem] w-max ${pathname === "/contact" ? 'before:absolute before:content-[""] before:-bottom-2 before:left-0 before:h-1 before:w-full before:bg-(--color-accent)' : ''}`} >Contact</Link>
      </nav>
    </>
  );
}
