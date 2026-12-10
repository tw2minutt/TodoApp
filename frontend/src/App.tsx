import Home from "./pages/Home";
import Login from "./pages/Login";
import { useAuth } from "./components/hooks/useAuth";
import { t } from "./i18n/vi/i18n3";

function App() {
    const { isLoading, isAuthenticated } = useAuth();

    if (isLoading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[var(--bg)] text-[13px] text-[var(--muted)]" role="status">
                <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--accent)]" />
                {t("loading")}
            </main>
        );
    }

    if (!isAuthenticated) {
        return <Login />;
    }

    return <Home />;
}

export default App;