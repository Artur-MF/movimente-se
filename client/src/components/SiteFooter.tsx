import Link from "next/link";
import { contactEmail, instagramUrl, navigation, participationUrl, type PublicPage } from "@/data/site";

export function SiteFooter({ currentPage }: { currentPage: PublicPage }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" id="contato" tabIndex={-1} data-menu-background>
      <div className="container">
        <div className="footer-grid">
          <div>
            <h2>Movimente-se</h2>
            <p>Extensão do IF Sudeste Campus Cataguases, conectando educação, saúde, esporte e comunidade.</p>
            <img className="footer-institution-logo" src="/assets/institucional/if-sudeste-mg-branca.png"
              alt="IF Sudeste MG" width={285} height={74} loading="lazy" />
          </div>
          <div>
            <h3>Navegação</h3>
            <ul className="footer-links">
              {navigation.filter(({ id }) => id !== currentPage).map(({ id, label, href }) => (
                <li key={id}><Link href={href} prefetch={false}>{label}</Link></li>
              ))}
              <li><a href={participationUrl} target="_blank" rel="noopener">Links oficiais</a></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h3>Contato</h3>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            <span>Cataguases, Minas Gerais</span>
            <a href={instagramUrl} target="_blank" rel="noopener" aria-label="Instagram do Movimente-se">
              Instagram: @movimentese_if
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} Movimente-se.</span>
          <span>Projeto público, gratuito e inclusivo.</span>
        </div>
      </div>
    </footer>
  );
}
