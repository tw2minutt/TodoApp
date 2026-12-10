import { useState } from "react";
import { useAuth } from "../components/hooks/useAuth";
import { t } from "../i18n/vi/i18n3";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login({ email, password });
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? t("login.invalidCredentials")
          : t("login.unexpectedError")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-[var(--bg)] via-[var(--panel-dark)] to-[var(--accent-panel)] [background-size:300%_300%] animate-gradient-diagonal motion-reduce:animate-none p-5 text-[var(--text)]">
      <section
        className="w-full max-w-[410px] rounded-xl border border-[var(--border)] bg-[var(--panel-dark)] p-9 shadow-[0_24px_70px_rgba(0,0,0,0.35)] max-[480px]:px-[22px] max-[480px]:py-[26px]"
        aria-label={t("login.regionLabel")}
      >
        <a className="inline-flex items-center gap-[9px] text-[19px] font-bold text-[var(--text)]" href="/" aria-label={t("homeLabel")}>
          <span className="grid h-[30px] w-[30px] place-items-center rounded-lg bg-[var(--accent)] text-[var(--accent-text)]" aria-hidden="true">✓</span>
          <span>{t("brand")}</span>
        </a>

        <div className="my-8">
          <h1 className="mb-[7px] text-[26px] font-semibold">{t("login.heading")}</h1>
          <p className="m-0 text-sm text-[var(--muted)]">{t("login.description")}</p>
        </div>

        <form className="grid gap-2.5" onSubmit={handleSubmit}>
          <label className="mt-[7px] text-[13px] font-semibold" htmlFor="email">{t("login.email")}</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={t("login.emailPlaceholder")}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-3 text-[var(--text)] outline-none placeholder:text-[var(--muted-strong)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--focus-ring)]"
            required
          />

          <label className="mt-[7px] text-[13px] font-semibold" htmlFor="password">{t("login.password")}</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder={t("login.passwordPlaceholder")}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-3 text-[var(--text)] outline-none placeholder:text-[var(--muted-strong)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--focus-ring)]"
            required
          />

          {error && <p className="text-[13px] text-[var(--error)]" role="alert">{error}</p>}

          <button
            className="min-h-[42px] rounded-lg bg-gradient-to-r from-[var(--accent)] to-[var(--accent-hover)] font-semibold text-[var(--accent-text)] hover:brightness-105 disabled:cursor-wait disabled:opacity-70"
            type="submit"
            disabled={loading}
          >
            {loading ? t("login.submitting") : t("login.submit")}
          </button>
        </form>
      </section>
    </main>
  );
}
