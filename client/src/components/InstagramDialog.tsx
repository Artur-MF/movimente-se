"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { instagramUrl } from "@/data/site";

export function InstagramDialog({ title, children }: { title: string; children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    function openDialog(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[data-instagram-dialog]") : null;
      const dialog = dialogRef.current;
      if (!link || !dialog || dialog.open || typeof dialog.showModal !== "function") return;

      event.preventDefault();
      trigger.current = link;
      dialog.showModal();
      document.body.classList.add("dialog-open");
      closeButton.current?.focus();
    }

    document.addEventListener("click", openDialog);
    return () => {
      document.removeEventListener("click", openDialog);
      document.body.classList.remove("dialog-open");
    };
  }, []);

  function finishClosing() {
    document.body.classList.remove("dialog-open");
    trigger.current?.focus();
    trigger.current = null;
  }

  return (
    <dialog ref={dialogRef} className="contact-dialog" id="instagram-contact-dialog"
      aria-labelledby="instagram-dialog-title" aria-describedby="instagram-dialog-description"
      onClose={finishClosing} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      <div className="contact-dialog__panel">
        <button ref={closeButton} className="contact-dialog__close" type="button"
          aria-label="Fechar janela" onClick={() => dialogRef.current?.close()}>×</button>
        <p className="eyebrow">Fale com a gente</p>
        <h2 id="instagram-dialog-title">{title}</h2>
        <p id="instagram-dialog-description">{children}</p>
        <div className="contact-dialog__actions">
          <a className="button button--primary" href={instagramUrl} target="_blank" rel="noopener">
            Abrir Instagram
          </a>
          <button className="button button--outline" type="button"
            onClick={() => dialogRef.current?.close()}>Agora não</button>
        </div>
      </div>
    </dialog>
  );
}
