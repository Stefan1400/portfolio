'use client';

import Hamburger from "../icons/Hamburger";
import { useState, useEffect, useRef, type MouseEvent } from "react";
import Link from "next/link";
import MenuDropdown from "./MenuDropdown";
import { X } from "lucide-react";
import { useLenis } from "../smoothScrolling";

export type NavItem = {
   id: string;
   label: string;
}

type NavbarProps = {
   minimal?: boolean;
}

const navItems: NavItem[] = [
   { id: 'hero', label: 'Home' },
   { id: 'projects', label: 'Selected Work' },
   { id: 'contact', label: 'Contact' },
];

export default function Navbar({ minimal = false }: NavbarProps) {
   const [menuOpen, setMenuOpen] = useState(false);
   const [activeSection, setActiveSection] = useState("hero");
   const activeSectionRef = useRef("hero");
   const [navigationTarget, setNavigationTarget] = useState<string | null>(null);
   const navigationTargetRef = useRef<string | null>(null);
   const navigationIdRef = useRef(0);
   const navigationUnsubscribeRef = useRef<(() => void) | null>(null);
   const lenisRef = useLenis();

   function toggleMenuOpen() {
      setMenuOpen(prev => !prev);
   };

   function synchronizeUrl(sectionId: string) {
      const nextUrl = sectionId === "hero" ? "/" : `/#${sectionId}`;
      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

      if (currentUrl !== nextUrl) {
         window.history.replaceState(window.history.state, "", nextUrl);
      }
   }

   function startSectionNavigation(sectionId: string) {
      const lenis = lenisRef?.current;
      if (!lenis) {
         return false;
      }

      navigationUnsubscribeRef.current?.();
      navigationUnsubscribeRef.current = null;
      const navigationId = ++navigationIdRef.current;
      navigationTargetRef.current = sectionId;
      setNavigationTarget(sectionId);

      const releaseNavigationTarget = (interrupted: boolean) => {
         if (navigationIdRef.current !== navigationId) {
            return;
         }

         navigationIdRef.current += 1;
         navigationTargetRef.current = null;
         setNavigationTarget(null);

         const viewportCenter = window.innerHeight / 2;
         const sectionAtCenter = navItems.find(({ id }) => {
            const section = document.getElementById(id);
            if (!section) {
               return false;
            }

            const bounds = section.getBoundingClientRect();
            return bounds.top < viewportCenter && bounds.bottom >= viewportCenter;
         });
         const finalSection = interrupted
            ? sectionAtCenter?.id ?? sectionId
            : sectionId;

         activeSectionRef.current = finalSection;
         setActiveSection(finalSection);
         synchronizeUrl(finalSection);
         navigationUnsubscribeRef.current?.();
         navigationUnsubscribeRef.current = null;
      };

      navigationUnsubscribeRef.current = lenis.on("virtual-scroll", ({ deltaX, deltaY }) => {
         if (deltaX !== 0 || deltaY !== 0) {
            releaseNavigationTarget(true);
         }
      });

      lenis.scrollTo(`#${sectionId}`, {
         onComplete: () => releaseNavigationTarget(false),
      });

      return true;
   }

   function navigateToSection(
      event: MouseEvent<HTMLAnchorElement>,
      sectionId: string,
      closeMenu = false,
   ) {
      const lenis = lenisRef?.current;

      if (closeMenu) {
         setMenuOpen(false);
         document.body.style.overflow = "auto";
      }

      if (
         !lenis ||
         event.button !== 0 ||
         event.metaKey ||
         event.ctrlKey ||
         event.shiftKey ||
         event.altKey
      ) {
         return;
      }

      event.preventDefault();
      const targetUrl = `${event.currentTarget.pathname}${event.currentTarget.search}${event.currentTarget.hash}`;
      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (targetUrl !== currentUrl) {
         window.history.pushState(null, "", targetUrl);
      }
      startSectionNavigation(sectionId);
   }

   useEffect(() => {
      document.body.style.overflow = menuOpen ? "hidden" : "auto";
   }, [menuOpen]);

   useEffect(() => {
      const sections = navItems
         .map(({ id }) => document.getElementById(id))
         .filter((section): section is HTMLElement => section !== null);

      if (sections.length === 0 || !("IntersectionObserver" in window)) {
         return;
      }

      let observer: IntersectionObserver | null = null;

      function observeSections() {
         observer?.disconnect();

         const viewportCenter = window.innerHeight / 2;
         const topInset = Math.floor(viewportCenter);
         const bottomInset = Math.max(0, window.innerHeight - topInset - 1);

         observer = new IntersectionObserver(
            entries => {
               if (navigationTargetRef.current !== null) {
                  return;
               }

               const intersectingEntries = entries.filter(entry => entry.isIntersecting);

               if (intersectingEntries.length === 0) {
                  return;
               }

               const activeEntry =
                  intersectingEntries.find(
                     entry =>
                        entry.boundingClientRect.top < viewportCenter &&
                        entry.boundingClientRect.bottom >= viewportCenter,
                  ) ?? intersectingEntries[0];

               const sectionId = activeEntry.target.id;

               if (activeSectionRef.current !== sectionId) {
                  activeSectionRef.current = sectionId;
                  setActiveSection(sectionId);
               }

               synchronizeUrl(sectionId);
            },
            {
               rootMargin: `-${topInset}px 0px -${bottomInset}px 0px`,
               threshold: 0,
            },
         );

         sections.forEach(section => observer?.observe(section));
      }

      function handlePopState() {
         if (window.location.pathname !== "/") {
            return;
         }

         const sectionId = window.location.hash.slice(1) || "hero";
         if (!navItems.some(item => item.id === sectionId)) {
            return;
         }

         if (!startSectionNavigation(sectionId)) {
            document.getElementById(sectionId)?.scrollIntoView();
            activeSectionRef.current = sectionId;
            setActiveSection(sectionId);
         }
      }

      observeSections();
      window.addEventListener("resize", observeSections);
      window.addEventListener("popstate", handlePopState);

      return () => {
         observer?.disconnect();
         window.removeEventListener("resize", observeSections);
         window.removeEventListener("popstate", handlePopState);
         navigationUnsubscribeRef.current?.();
      };
   }, []);

   const highlightedSection = navigationTarget ?? activeSection;
   const logoClassName = "text-white text-3xl md:text-4xl leading-none";
  
   return (
    <nav className={`${!menuOpen ? 'bg-[#131313]/80 backdrop-blur-md' : 'bg-[#131313]'} fixed top-0 left-0 w-full z-50`}>
      <div className="relative max-w-8xl mx-auto px-5 md:px-10 py-6 flex items-center justify-between">
         {minimal ? (
            <Link
               href="/"
               className={`flex ${logoClassName}`}
               style={{ fontFamily: "var(--font-mr-dafoe)" }}
            >
               SB
            </Link>
         ) : (
            <>
               {/* MOBILE LOGO */}
               <Link
                  onClick={event => navigateToSection(event, "hero", true)}
                  href="/"
                  className={`flex md:hidden ${logoClassName}`}
                  style={{ fontFamily: "var(--font-mr-dafoe)" }}
               >
                  SB
               </Link>

               {/* DESKTOP LOGO */}
               <Link
                  onClick={event => navigateToSection(event, "hero")}
                  href="/"
                  className={`hidden md:flex ${logoClassName}`}
                  style={{ fontFamily: "var(--font-mr-dafoe)" }}
               >
                  SB
               </Link>

               {/* MOBILE MENU CLOSE / OPEN */}
               <button
                  onClick={toggleMenuOpen}
                  type="button"
                  className="md:hidden relative flex w-8 h-8 items-center justify-center"
               >
                  {/* Hamburger */}
                  <span
                     className={`
                        absolute transition-all duration-300 ease-in-out
                        ${menuOpen ? "opacity-0 rotate-90 scale-75" : "opacity-100 rotate-0 scale-100"}
                     `}
                  >
                     <Hamburger />
                  </span>

                  {/* X icon */}
                  <span
                     className={`
                        absolute transition-all duration-300 ease-in-out
                        ${menuOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75"}
                     `}
                  >
                     <X size={33} strokeWidth={1} color="white" />
                  </span>
               </button>
            </>
         )}

         {/* DESKTOP NAV */}
         {!minimal && (
            <ul className="hidden md:flex gap-8 text-sm">
               {navItems.map(navItem => (
                  <li key={navItem.id}>
                     <Link
                        href={navItem.id === "hero" ? "/" : `/#${navItem.id}`}
                        onClick={event => navigateToSection(event, navItem.id)}
                        className={
                           highlightedSection === navItem.id
                              ? "text-[#FF7F11] font-medium transition-colors duration-150 ease-in-out"
                              : "text-gray-400 hover:text-gray-200 transition-colors duration-150 ease-in-out"
                        }
                     >
                        {navItem.label}
                     </Link>
                  </li>
               ))}
            </ul>
         )}

         {/* MENU DROPDOWN */}
         {!minimal && (
            <MenuDropdown
               menuOpen={menuOpen}
               onNavigate={(event, sectionId) =>
                  navigateToSection(event, sectionId, true)
               }
               navItems={navItems}
               activeSection={highlightedSection}
            />
         )}
      </div>
    </nav>
  )
}