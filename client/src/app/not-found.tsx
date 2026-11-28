import Link from "next/link";

export default function NotFound() {
  return (
    <main className="login-page">
      <div className="login-card">
        <h1>Página não encontrada</h1>
        <p>Volte ao início para encontrar as atividades e os canais do Movimente-se.</p>
        <Link className="button button--primary" href="/" prefetch={false}>Ir para o início</Link>
      </div>
    </main>
  );
}
