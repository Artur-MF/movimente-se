import Link from "next/link";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SiteShell } from "@/components/SiteShell";
import { TeamDirectory } from "@/components/TeamDirectory";
import { publicMetadata } from "@/data/metadata";

export const metadata = publicMetadata(
  "Equipe — Movimente-se",
  "Conheça a equipe de coordenação, profissionais, bolsistas e voluntários do Movimente-se.",
  "Equipe — Movimente-se",
  "Pessoas que transformam conhecimento em cuidado e impacto social.",
);

export default function TeamPage() {
  return (
    <SiteShell currentPage="equipe">
      <section className="page-hero page-hero--team" aria-labelledby="page-title">
        <ResponsiveImage className="page-hero__media" image={{ file: "capa-equipe", alt: "Equipe do Movimente-se reunida", width: 1416, height: 800 }} priority />
        <div className="container page-hero__content">
          <p className="eyebrow">Quem faz acontecer</p>
          <h1 id="page-title">Pessoas que transformam conhecimento em cuidado</h1>
          <p>Coordenação, profissionais, bolsistas e voluntários trabalham em rede para planejar, orientar e acompanhar cada ação.</p>
          <ul className="hero__facts" aria-label="Características da equipe">
            <li>Trabalho em rede</li>
            <li>Formação prática</li>
            <li>Impacto comunitário</li>
          </ul>
        </div>
      </section>

      <section className="section section--white team-showcase">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Nossa equipe</p>
              <h2>Encontre as pessoas por função</h2>
            </div>
            <p className="section-heading__copy">Conheça quem coordena e participa de cada projeto do Movimente-se.</p>
          </div>
          <TeamDirectory />
        </div>
      </section>

      <section className="cta-band" aria-labelledby="cta-title">
        <div className="container cta-band__inner">
          <div>
            <h2 id="cta-title">Quer colaborar com o Movimente-se?</h2>
            <p>Converse com a equipe sobre voluntariado, apoio técnico, espaços e parcerias institucionais.</p>
          </div>
          <div className="cta-band__actions">
            <a className="button button--primary" href="mailto:movimenteseif@gmail.com?subject=Quero%20colaborar%20com%20o%20Movimente-se">Falar com a equipe</a>
            <Link className="button button--outline" prefetch={false} href="/sobre/">Conhecer o projeto</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
