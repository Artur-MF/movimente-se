import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "Acesso restrito — Movimente-se",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="login-page">
      <main className="login-card">
        <ThemeToggle className="login-theme" />
        <Link className="brand" href="/" prefetch={false}>
          <img src="/assets/optimized/logo.webp" alt="" width={42} height={42} />
          <span>Movimente-se</span>
        </Link>
        <h1>Acesso restrito</h1>
        <p>Área destinada à equipe autorizada. Participantes não precisam entrar para consultar as atividades.</p>
        <form method="post" action="/login">
          <div className="form-field">
            <label htmlFor="cpf">CPF</label>
            <input id="cpf" type="text" name="cpf" inputMode="numeric" autoComplete="username"
              pattern="[0-9]{11}" maxLength={11} placeholder="Somente números" required />
          </div>
          <div className="form-field">
            <label htmlFor="email">E-mail institucional</label>
            <input id="email" type="email" name="email" autoComplete="email" required />
          </div>
          <button className="button button--primary" type="submit">Entrar</button>
        </form>
        <Link className="login-back" href="/" prefetch={false}>← Voltar ao site público</Link>
      </main>
    </div>
  );
}
