"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type TeamTab = {
  id: string;
  label: string;
  count: number;
  content: ReactNode;
};

export function TeamTabs({ groups }: { groups: readonly TeamTab[] }) {
  const [selected, setSelected] = useState(0);
  const tabList = useRef<HTMLDivElement>(null);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const lastIndex = groups.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = index === lastIndex ? 0 : index + 1;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = index === 0 ? lastIndex : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = lastIndex;
        break;
      default:
        return;
    }
    event.preventDefault();
    setSelected(next);
    tabList.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }

  return (
    <>
      <div ref={tabList} className="team-tabs" role="tablist" aria-label="Grupos da equipe">
        {groups.map(({ id, label, count }, index) => (
          <button key={id} className="team-tab" id={`tab-${id}`} type="button" role="tab"
            aria-selected={selected === index} aria-controls={`panel-${id}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)} onKeyDown={(event) => navigate(event, index)}>
            {label} <span>{count}</span>
          </button>
        ))}
      </div>
      {groups.map(({ id, content }, index) => (
        <section key={id} className="team-panel" id={`panel-${id}`} role="tabpanel"
          aria-labelledby={`tab-${id}`} hidden={selected !== index} tabIndex={0}>
          {content}
        </section>
      ))}
    </>
  );
}
