import type { ReactNode } from "react";
import type { PublicPage } from "@/data/site";
import { RevealSections } from "./RevealSections";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function SiteShell({ currentPage, children }: { currentPage: PublicPage; children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#conteudo" data-menu-background>Pular para o conteúdo</a>
      <SiteHeader currentPage={currentPage} />
      <main id="conteudo" tabIndex={-1} data-menu-background>
        {children}
      </main>
      <SiteFooter currentPage={currentPage} />
      <RevealSections key={currentPage} />
    </>
  );
}
