import Link from "next/link";
import { ActivityCard } from "@/components/ActivityCard";
import { ProjectVideo } from "@/components/ProjectVideo";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SiteShell } from "@/components/SiteShell";
import { featuredActivities } from "@/data/activities";
import { publicMetadata } from "@/data/metadata";
import { participationUrl, supportUrl } from "@/data/site";

export const metadata = publicMetadata(
  "Movimente-se — Saúde, esporte e comunidade",
  "Movimente-se: extensão gratuita do IF Sudeste MG que aproxima saúde, esporte, educação e comunidade em Cataguases.",
  "Movimente-se — Movimento que aproxima, cuida e transforma",
  "Atividades gratuitas de saúde, esporte e lazer para a comunidade de Cataguases.",
);

export default function HomePage() {
  return (
    <SiteShell currentPage="inicio">
      <section className="hero" aria-labelledby="hero-title">
        <ResponsiveImage className="hero__media" image={{ file: "corrida0", alt: "Participantes do Movimente-se em atividade ao ar livre", width: 1600, height: 1200 }} priority />
        <div className="container hero__content">
          <p className="eyebrow">Extensão gratuita do IF Sudeste MG</p>
          <h1 id="hero-title">Movimento que aproxima, cuida e transforma</h1>
          <p className="hero__lead">Esporte, saúde e lazer conectando o IF Sudeste Campus Cataguases à comunidade — com experiências inclusivas e formação prática para estudantes.</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#atividades-destaque">Conheça as atividades</a>
            <a className="button button--secondary" href="#como-participar">Saiba como participar</a>
          </div>
          <ul className="hero__facts" aria-label="Características do projeto">
            <li>Gratuito</li>
            <li>Para diferentes idades</li>
            <li>Em Cataguases</li>
          </ul>
        </div>
      </section>

      <section className="section section--soft video-section" id="video-projeto" aria-labelledby="video-title">
        <div className="container video-section__layout">
          <div className="video-section__intro">
            <p className="eyebrow">Movimento em comunidade</p>
            <h2 id="video-title">Veja o Movimente-se acontecer</h2>
            <p>Conheça de perto as experiências que conectam esporte, saúde e convivência à nossa comunidade.</p>
          </div>
          <ProjectVideo />
        </div>
      </section>

      <section className="section section--white" id="atividades-destaque">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Encontre seu movimento</p>
              <h2>Atividades para diferentes momentos da vida</h2>
            </div>
            <p className="section-heading__copy">Conheça algumas das ações que reúnem exercício, convivência e cuidado. A disponibilidade de vagas e os requisitos são informados nos canais oficiais.</p>
          </div>
          <div className="card-grid">
            {featuredActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} variant="featured" />
            ))}
          </div>
          <div className="section-action">
            <Link className="button button--outline" prefetch={false} href="/atividades/">Ver todas as atividades</Link>
          </div>
        </div>
      </section>

      <section className="impact-strip" aria-labelledby="impacto-title">
        <div className="container impact-grid">
          <div className="impact-intro">
            <p className="eyebrow">Nosso alcance</p>
            <h2 id="impacto-title">Impacto feito em comunidade</h2>
            <p>Indicadores de referência da fase inicial do projeto.</p>
          </div>
          <div className="impact-metrics">
            <article className="impact-item">
              <div className="impact-item__top">
                <span className="impact-item__label">Alcance comunitário</span>
                <span className="impact-item__index" aria-hidden="true">01</span>
              </div>
              <strong>+600</strong>
              <p>famílias alcançadas</p>
            </article>
            <article className="impact-item">
              <div className="impact-item__top">
                <span className="impact-item__label">Rede de projetos</span>
                <span className="impact-item__index" aria-hidden="true">02</span>
              </div>
              <strong>14</strong>
              <p>ações reunidas</p>
            </article>
            <article className="impact-item">
              <div className="impact-item__top">
                <span className="impact-item__label">Trajetória inicial</span>
                <span className="impact-item__index" aria-hidden="true">03</span>
              </div>
              <strong>14</strong>
              <p>meses de atuação</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--white supporter" id="apoio" aria-labelledby="apoio-title">
        <div className="container supporter__card">
          <div className="supporter__intro">
            <p className="eyebrow">Sua parceria coloca o cuidado em movimento</p>
            <h2 id="apoio-title">Seja nosso apoiador</h2>
            <p>Ajude a ampliar o acesso gratuito ao esporte, à saúde e ao lazer em Cataguases. Sua empresa ou instituição pode fazer parte dessa transformação junto com o Movimente-se.</p>
            <a className="button button--primary" href={supportUrl} target="_blank" rel="noopener noreferrer">Quero ser apoiador <span aria-hidden="true">↗</span></a>
            <p className="supporter__note">Preencha o formulário de interesse. Nossa equipe entrará em contato para conversar sobre a parceria.</p>
          </div>
          <div className="supporter__options">
            <h3>Diferentes formas de somar</h3>
            <ul>
              <li>
                <span aria-hidden="true">01</span>
                <div>
                  <strong>Apoio financeiro</strong>
                  <p>Contribua para as ações do projeto.</p>
                </div>
              </li>
              <li>
                <span aria-hidden="true">02</span>
                <div>
                  <strong>Materiais e equipamentos</strong>
                  <p>Apoie as atividades com recursos para a prática.</p>
                </div>
              </li>
              <li>
                <span aria-hidden="true">03</span>
                <div>
                  <strong>Serviços e eventos</strong>
                  <p>Compartilhe o que sua organização faz de melhor.</p>
                </div>
              </li>
            </ul>
            <p>Vamos encontrar juntos uma forma de colaborar.</p>
          </div>
        </div>
      </section>

      <section className="section" id="como-participar">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Como participar</p>
              <h2>Do interesse ao primeiro encontro</h2>
            </div>
            <p className="section-heading__copy">Cada ação pode ter público, vagas e requisitos próprios. O caminho começa pelos canais oficiais do projeto.</p>
          </div>
          <div className="steps">
            <article className="step">
              <h3>Escolha uma atividade</h3>
              <p>Veja qual proposta combina com seu perfil e objetivo.</p>
            </article>
            <article className="step">
              <h3>Confira os requisitos</h3>
              <p>Observe público, faixa etária e orientações de segurança.</p>
            </article>
            <article className="step">
              <h3>Faça sua inscrição</h3>
              <p>Acesse o canal oficial e acompanhe a disponibilidade.</p>
            </article>
            <article className="step">
              <h3>Participe e acompanhe</h3>
              <p>Compareça aos encontros e compartilhe sua experiência.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--soft section--purpose" id="proposito">
        <div className="container split purpose-card">
          <div className="split__media split__media--purpose">
            <img src="/assets/Projetos/acolhimento-pilates.png" alt="Integrante do Movimente-se ao lado de uma participante em um espaço de Pilates" width={1080} height={1080} loading="lazy" />
          </div>
          <div className="split__content">
            <p className="eyebrow">Nosso propósito</p>
            <h2>Saúde integral com acesso, ciência e acolhimento</h2>
            <p>O Movimente-se amplia o acesso gratuito a práticas que favorecem a saúde física, mental e social, enquanto aproxima o IF Sudeste MG da comunidade e cria experiências formativas para estudantes.</p>
            <div className="pillars">
              <div className="pillar">
                <strong>Acesso e inclusão</strong>
                <span>Atividades gratuitas para diferentes públicos.</span>
              </div>
              <div className="pillar">
                <strong>Saúde integral</strong>
                <span>Cuidado físico, mental e social.</span>
              </div>
              <div className="pillar">
                <strong>Educação e ciência</strong>
                <span>Conhecimento aplicado em situações reais.</span>
              </div>
              <div className="pillar">
                <strong>Comunidade</strong>
                <span>Convivência e responsabilidade social.</span>
              </div>
            </div>
            <p>
              <Link className="text-link" prefetch={false} href="/sobre/">Conheça nossa história</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="institutional-banner">
            <ResponsiveImage image={{ file: "extensaoif", alt: "Estudantes e comunidade em ação de extensão do IF Sudeste MG", width: 1600, height: 900 }} sizes="(max-width: 680px) calc(100vw - 2rem), 560px" />
            <div className="institutional-banner__content">
              <img className="institutional-logo institutional-logo--light" src="/assets/institucional/if-sudeste-mg-branca.png" alt="IF Sudeste MG" width={285} height={74} loading="lazy" />
              <p className="eyebrow">Extensão que forma e transforma</p>
              <h2>Impacto social e aprendizagem caminhando juntos</h2>
              <p>Professores, estudantes, colaboradores, voluntários e parceiros transformam conhecimento acadêmico em cuidado, organização e oportunidades para a comunidade.</p>
              <Link className="button button--secondary" prefetch={false} href="/equipe/">Conheça quem faz acontecer</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band" aria-labelledby="cta-title">
        <div className="container cta-band__inner">
          <div>
            <h2 id="cta-title">Pronto para se movimentar?</h2>
            <p>Consulte atividades, requisitos e inscrições nos canais oficiais do projeto.</p>
          </div>
          <div className="cta-band__actions">
            <a className="button button--primary" href={participationUrl} target="_blank" rel="noopener">Quero participar</a>
            <a className="button button--outline" href="mailto:movimenteseif@gmail.com">Falar com a equipe</a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
