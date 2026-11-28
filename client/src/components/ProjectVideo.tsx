"use client";

import { useEffect, useRef, useState } from "react";

const videoUrl = "/assets/videos/movimente-se.mp4";
const coverUrl = "/assets/videos/movimente-se-capa.webp";

const videoStatus = {
  idle: "Dê o play para conhecer o projeto.",
  loading: "Carregando vídeo…",
  playing: "Use os controles para pausar, ajustar o volume ou abrir em tela cheia.",
  error: "Não foi possível reproduzir o vídeo. Tente novamente.",
};

export function ProjectVideo() {
  const [status, setStatus] = useState<keyof typeof videoStatus>("idle");
  const videoRef = useRef<HTMLVideoElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const visible = status === "loading" || status === "playing";

  useEffect(() => {
    if (status === "playing") videoRef.current?.focus();
    if (status === "error") playButton.current?.focus();
  }, [status]);

  async function play() {
    const video = videoRef.current;
    if (!video || visible) return;

    setStatus("loading");
    if (!video.getAttribute("src") || video.error) {
      video.src = videoUrl;
      video.load();
    }

    try {
      await video.play();
      setStatus("playing");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="video-feature">
      <div className="video-feature__frame">
        <video ref={videoRef} className="video-feature__player" width={848} height={480} controls
          playsInline preload="none" poster={coverUrl} aria-label="Vídeo de apresentação do Movimente-se"
          hidden={!visible} onError={() => setStatus("error")}>
          Seu navegador não oferece reprodução de vídeo nesta página.
        </video>
        <div className="video-feature__cover" hidden={visible}>
          <img src={coverUrl} alt="" width={848} height={480} loading="lazy" />
          <div className="video-feature__overlay">
            <button ref={playButton} className="video-feature__play" type="button" onClick={play}
              aria-label="Assistir ao vídeo de apresentação do Movimente-se, duração de 5 minutos e 45 segundos">
              <span className="video-feature__play-icon" aria-hidden="true">▶</span>
              <span>Assistir ao vídeo</span>
              <span aria-hidden="true">· 5:45</span>
            </button>
          </div>
        </div>
      </div>
      <p className="video-feature__status" role="status">{videoStatus[status]}</p>
      <noscript><p className="video-feature__status">
        <a href={videoUrl}>Assistir ao vídeo de apresentação (5 min 45 s)</a>
      </p></noscript>
    </div>
  );
}
