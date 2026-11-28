import Link from "next/link";
import type { Activity } from "@/data/activities";
import { participationUrl } from "@/data/site";
import { ResponsiveImage } from "./ResponsiveImage";

const cardSizes = "(max-width: 680px) calc(100vw - 2rem), (max-width: 960px) calc((100vw - 4rem) / 2), 380px";

export function ActivityCard({
  activity, variant = "catalog", registration = false,
}: {
  activity: Activity;
  variant?: "catalog" | "featured";
  registration?: boolean;
}) {
  const feature = variant === "featured" ? activity.featured : undefined;
  const image = { ...activity.image, alt: feature?.alt ?? activity.image.alt };

  return (
    <article className="activity-card" id={feature ? undefined : activity.id}>
      <div className="activity-card__media">
        <ResponsiveImage image={image} sizes={cardSizes} />
      </div>
      <div className="activity-card__body">
        <div className="activity-card__tags">
          <span className="tag">{feature?.audience ?? activity.audience}</span>
          <span className="tag tag--status">{feature ? "Consulte vagas" : activity.status}</span>
        </div>
        <h3>{activity.title}</h3>
        <p>{feature?.description ?? activity.description}</p>
        {feature && (
          <Link className="text-link" href={`/atividades/#${activity.id}`} prefetch={false}>
            Ver atividade
          </Link>
        )}
        {registration && (
          <a className="text-link" href={participationUrl} target="_blank" rel="noopener">
            Consultar inscrições
          </a>
        )}
      </div>
    </article>
  );
}
