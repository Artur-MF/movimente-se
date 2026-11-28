import Link from "next/link";
import { InstagramDialog } from "@/components/InstagramDialog";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SiteShell } from "@/components/SiteShell";
import { publicMetadata } from "@/data/metadata";
import { instagramUrl } from "@/data/site";

export const metadata = publicMetadata(
  "Sobre — Movimente-se",
  "Conheça a história, o propósito e o impacto comunitário do Movimente-se.",
  "Sobre — Movimente-se",
  "Educação pública, saúde e comunidade em movimento.",
);

export default function AboutPage() {
  return (
    <SiteShell currentPage="sobre">
      <section className="page-hero" aria-labelledby="page-title">
        <ResponsiveImage className="page-hero__media" image={{ file: "idoso_grama", alt: "Participantes do Movimente-se reunidos em atividade ao ar livre", width: 1600, height: 720 }} priority />
        <div className="container page-hero__content">
          <p className="eyebrow">Nossa história</p>
          <h1 id="page-title">Uma rede de cuidado, aprendizagem e transformação social</h1>
          <p>O Movimente-se aproxima o IF Sudeste MG da comunidade por meio de experiências gratuitas de exercício, esporte e lazer.</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split">
          <div className="split__content story-copy">
            <p className="eyebrow">Como tudo começou</p>
            <h2>Conhecimento que atravessa os muros do campus</h2>
            <p>Diante dos desafios do sedentarismo e da rotina, o <strong>Movimente-se</strong> nasceu no IF Sudeste Campus Cataguases como uma iniciativa de extensão voltada à saúde, à inclusão e ao bem-estar.</p>
            <p>Mais do que uma atividade isolada, ele se tornou uma marca integradora para diferentes projetos. A comunidade encontra oportunidades de cuidado e convivência, enquanto estudantes aplicam conhecimentos em planejamento, comunicação, acompanhamento e gestão.</p>
            <p>Essa dupla função — <strong>impacto social e formação prática</strong> — orienta cada nova ação.</p>
            <div className="institutional-signature">
              <span>Uma iniciativa de extensão do</span>
              <img className="institutional-logo institutional-logo--color" src="/assets/institucional/if-sudeste-mg-color.png" alt="IF Sudeste MG" width={285} height={63} loading="lazy" />
            </div>
          </div>
          <div className="split__media">
            <ResponsiveImage image={{ file: "extensaoif", alt: "Estudantes e profissionais em ação extensionista", width: 1600, height: 900 }} sizes="(max-width: 680px) calc(100vw - 2rem), 560px" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Um ciclo contínuo</p>
              <h2>Da escuta à melhoria de cada ação</h2>
            </div>
            <p className="section-heading__copy">O trabalho combina planejamento, execução responsável e avaliação para responder às necessidades reais dos participantes.</p>
          </div>
          <div className="timeline">
            <article>
              <span>01 · Escuta</span>
              <h3>Entender demandas</h3>
              <p>A equipe identifica públicos, necessidades e oportunidades na comunidade.</p>
            </article>
            <article>
              <span>02 · Planejamento</span>
              <h3>Construir a atividade</h3>
              <p>São definidos objetivos, equipe, locais, vagas e formas de acompanhamento.</p>
            </article>
            <article>
              <span>03 · Encontros</span>
              <h3>Colocar em movimento</h3>
              <p>As atividades acontecem com orientação e adaptações para participação segura.</p>
            </article>
            <article>
              <span>04 · Evolução</span>
              <h3>Avaliar e melhorar</h3>
              <p>Frequência, satisfação e resultados ajudam a aperfeiçoar as próximas edições.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Quem pode participar</p>
              <h2>Atividades pensadas para diferentes públicos</h2>
            </div>
            <p className="section-heading__copy">Cada projeto define critérios próprios, respeitando faixa etária, número de vagas e condições para uma prática segura.</p>
          </div>
          <div className="audience-grid">
            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">A</span>
              <h3>Adolescentes</h3>
              <p>Estudantes de escolas públicas em atividades como beach tennis e tênis de mesa.</p>
            </article>
            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">C</span>
              <h3>Comunidade adulta</h3>
              <p>Jovens e adultos em iniciativas de caminhada, corrida e promoção da saúde.</p>
            </article>
            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">60+</span>
              <h3>Pessoas idosas</h3>
              <p>Exercícios físicos e cognitivos voltados à autonomia e à qualidade de vida.</p>
            </article>
            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">IF</span>
              <h3>Estudantes do IF</h3>
              <p>Formação prática em extensão, gestão, comunicação e responsabilidade social.</p>
            </article>
            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">S</span>
              <h3>Servidores</h3>
              <p>Atividades de lazer, integração, Pilates, esporte e cuidado no trabalho.</p>
            </article>
            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">+</span>
              <h3>Parceiros e voluntários</h3>
              <p>Colaboração técnica, espaços e recursos que ampliam o alcance do projeto.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Compromissos</p>
              <h2>Educação pública a serviço da comunidade</h2>
            </div>
            <p className="section-heading__copy">O projeto se orienta por acesso gratuito, cuidado responsável e aprendizagem conectada à realidade.</p>
          </div>
          <div className="commitment-grid">
            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">01</span>
              <h3>Acesso e inclusão</h3>
              <p>Práticas que acolhem públicos diversos e respeitam seus ritmos e necessidades.</p>
            </article>
            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">02</span>
              <h3>Segurança e ética</h3>
              <p>Orientação adequada, proteção de dados e consentimento informado quando aplicável.</p>
            </article>
            <article className="info-card">
              <span className="info-card__icon" aria-hidden="true">03</span>
              <h3>Formação e impacto</h3>
              <p>Estudantes desenvolvem competências enquanto o conhecimento gera benefício social.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="cta-band" aria-labelledby="cta-title">
        <div className="container cta-band__inner">
          <div>
            <h2 id="cta-title">Faça parte dessa rede</h2>
            <p>Participe de uma atividade ou converse com a equipe sobre parcerias e novas possibilidades.</p>
          </div>
          <div className="cta-band__actions">
            <Link className="button button--primary" prefetch={false} href="/atividades/">Ver atividades</Link>
            <a className="button button--outline" href={instagramUrl} target="_blank" rel="noopener" data-instagram-dialog aria-haspopup="dialog">Quero ser parceiro</a>
          </div>
        </div>
      </section>

      <InstagramDialog title="Vamos conversar sobre uma parceria?">Envie uma mensagem para <strong>@movimentese_if</strong> no Instagram e conte brevemente como você gostaria de colaborar. Nossa equipe responderá por lá assim que possível.</InstagramDialog>
    </SiteShell>
  );
}
