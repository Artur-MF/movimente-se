import { ActivityCard } from "@/components/ActivityCard";
import { InstagramDialog } from "@/components/InstagramDialog";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SiteShell } from "@/components/SiteShell";
import { activeActivities, otherActivities } from "@/data/activities";
import { publicMetadata } from "@/data/metadata";
import { instagramUrl, participationUrl } from "@/data/site";

export const metadata = publicMetadata(
  "Atividades — Movimente-se",
  "Conheça as atividades gratuitas do projeto Movimente-se em Cataguases.",
  "Atividades — Movimente-se",
  "Esporte, saúde e lazer para diferentes públicos em Cataguases.",
);

export default function ActivitiesPage() {
  return (
    <SiteShell currentPage="atividades">
      <section className="page-hero" aria-labelledby="page-title">
        <ResponsiveImage className="page-hero__media" image={{ file: "idosos_piscina", alt: "Participantes em uma atividade coletiva do Movimente-se", width: 1600, height: 1200 }} priority />
        <div className="container page-hero__content">
          <p className="eyebrow">Catálogo de atividades</p>
          <h1 id="page-title">Um projeto, muitos caminhos para se movimentar</h1>
          <p>Encontre ações para adolescentes, adultos, pessoas idosas, estudantes e servidores. Todas integram saúde, convivência e aprendizagem.</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-heading section-heading--activities">
            <div>
              <p className="eyebrow">Conheça as atividades</p>
              <h2 className="activities-title">Atividades do Movimente-se</h2>
            </div>
            <p className="section-heading__copy">As vagas, horários e locais podem mudar a cada edição. Nos projetos ativos, use o link disponível para consultar as informações mais recentes no canal oficial.</p>
          </div>
          <div className="activity-catalog">
            <section className="activity-group activity-group--active">
              <div className="activity-group__header">
                <span className="activity-group__index">01</span>
                <div>
                  <p className="activity-group__kicker">Em andamento</p>
                  <h3>Projetos Ativos</h3>
                  <p>Iniciativas apresentadas como disponíveis ou em execução no momento.</p>
                </div>
                <span className="activity-group__count">{activeActivities.length} projetos</span>
              </div>
              <div className="card-grid">
                {activeActivities.map((activity) => (
                  <ActivityCard key={activity.id} activity={activity} registration />
                ))}
              </div>
            </section>
            <section className="activity-group activity-group--other">
              <div className="activity-group__header">
                <span className="activity-group__index">03</span>
                <div>
                  <p className="activity-group__kicker">Ações complementares</p>
                  <h3>Outras Atividades</h3>
                  <p>Formação, gestão e iniciativas que ampliam o alcance do Movimente-se.</p>
                </div>
                <span className="activity-group__count">{otherActivities.length} atividades</span>
              </div>
              <div className="card-grid">
                {otherActivities.map((activity) => (
                  <ActivityCard key={activity.id} activity={activity} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="cta-band" aria-labelledby="cta-title">
        <div className="container cta-band__inner">
          <div>
            <h2 id="cta-title">Não encontrou uma inscrição aberta?</h2>
            <p>Acompanhe os canais oficiais: novas turmas e oportunidades podem surgir ao longo do projeto.</p>
          </div>
          <div className="cta-band__actions">
            <a className="button button--primary" href={participationUrl} target="_blank" rel="noopener">Ver canais oficiais</a>
            <a className="button button--outline" href={instagramUrl} target="_blank" rel="noopener" data-instagram-dialog aria-haspopup="dialog">Tirar uma dúvida</a>
          </div>
        </div>
      </section>

      <InstagramDialog title="Quer tirar uma dúvida?">Envie uma mensagem para <strong>@movimentese_if</strong> no Instagram. Nossa equipe responderá por lá assim que possível.</InstagramDialog>
    </SiteShell>
  );
}
