"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navigation, participationUrl, supportUrl, type PublicPage } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader({ currentPage }: { currentPage: PublicPage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const focusAfterClose = useRef<"menu" | "footer" | null>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) {
      if (focusAfterClose.current === "menu") menuButton.current?.focus();
      if (focusAfterClose.current === "footer") document.getElementById("contato")?.focus({ preventScroll: true });
      focusAfterClose.current = null;
      return;
    }

    const trigger = menuButton.current;
    const links = Array.from(nav.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
    const previousInert = Array.from(document.querySelectorAll<HTMLElement>("[data-menu-background]"),
      (element) => ({ element, inert: element.inert }));
    const desktop = window.matchMedia("(min-width: 961px)");
    document.body.classList.add("menu-open");
    previousInert.forEach(({ element }) => { element.inert = true; });
    links[0]?.focus();

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        focusAfterClose.current = "menu";
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !trigger || !links.length) return;
      if (event.shiftKey && document.activeElement === links[0]) {
        event.preventDefault();
        trigger.focus();
      } else if (!event.shiftKey && document.activeElement === trigger) {
        event.preventDefault();
        links[0].focus();
      }
    }

    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }

    document.addEventListener("keydown", handleKey);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", handleKey);
      desktop.removeEventListener("change", closeOnDesktop);
      document.body.classList.remove("menu-open");
      previousInert.forEach(({ element, inert }) => { element.inert = inert; });
    };
  }, [open]);

  function closeMenu(focus: "menu" | "footer" | null = null) {
    if (!open) return;
    focusAfterClose.current = focus;
    setOpen(false);
  }

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} id="cabecalho">
      <div className="container site-header__inner">
        <Link className="brand" href="/" aria-label="Movimente-se, página inicial" data-menu-background>
          <img src="/assets/optimized/logo.webp" alt="" width={42} height={42} />
          <span>Movimente-se</span>
        </Link>
        <nav ref={nav} className={`site-nav${open ? " is-open" : ""}`} id="site-nav"
          aria-label="Navegação principal">
          <ul>
            {navigation.map(({ id, label, href }) => (
              <li key={id}>
                <Link href={href} aria-current={currentPage === id ? "page" : undefined} prefetch={false}
                  onClick={() => closeMenu(currentPage === id ? "menu" : null)}>
                  {label}
                </Link>
              </li>
            ))}
            <li><a href="#contato" onClick={() => closeMenu("footer")}>Contato</a></li>
            <li className="mobile-cta-item">
              <a className="mobile-cta" href={participationUrl} target="_blank" rel="noopener"
                onClick={() => closeMenu("menu")}>Quero participar</a>
            </li>
            <li className="mobile-cta-item">
              <a className="mobile-cta mobile-cta--supporter" href={supportUrl} target="_blank"
                rel="noopener noreferrer" onClick={() => closeMenu("menu")}>
                Ser apoiador <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </nav>
        <div data-menu-background><ThemeToggle /></div>
        <a className="button button--outline header-cta header-supporter" href={supportUrl}
          target="_blank" rel="noopener noreferrer" data-menu-background>
          Ser apoiador <span aria-hidden="true">↗</span>
        </a>
        <a className="button button--primary header-cta" href={participationUrl}
          target="_blank" rel="noopener" data-menu-background>Quero participar</a>
        <button ref={menuButton} className="menu-toggle" type="button" aria-controls="site-nav"
          aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open}
          onClick={() => open ? closeMenu("menu") : setOpen(true)}>
          <span />
        </button>
      </div>
      <button className={`menu-backdrop${open ? " is-open" : ""}`} type="button"
        tabIndex={-1} aria-hidden="true" onClick={() => closeMenu("menu")} />
    </header>
  );
}
