import { teamGroups, type TeamMember } from "@/data/team";
import { TeamTabs } from "./TeamTabs";

function PersonCard({ member }: { member: TeamMember }) {
  const { name, role, projects, multipleProjects, photo } = member;

  return (
    <article className="person-card">
      <img src={`/assets/optimized/fotos_equipe/${encodeURIComponent(photo.file)}`} alt={name}
        width={photo.width} height={photo.height} loading="lazy" />
      <div className="person-card__body">
        <h3>{name}</h3>
        <p className="person-card__role">{role}</p>
        <p className="person-card__projects">
          <strong>{multipleProjects ? "Projetos:" : "Projeto:"}</strong> {projects}
        </p>
      </div>
    </article>
  );
}

export function TeamDirectory() {
  const total = teamGroups.reduce((count, { members }) => count + members.length, 0);

  return (
    <div className="team-directory">
      <div className="team-directory__top">
        <div>
          <p className="team-directory__title">Diretório do projeto</p>
          <p className="team-directory__hint">Selecione um grupo para conhecer seus integrantes.</p>
        </div>
        <span className="team-directory__total">{total} pessoas</span>
      </div>
      <TeamTabs groups={teamGroups.map(({ id, label, members }) => ({
        id,
        label,
        count: members.length,
        content: (
          <div className="team-grid">
            {members.map((member) => <PersonCard key={member.name} member={member} />)}
          </div>
        ),
      }))} />
    </div>
  );
}
