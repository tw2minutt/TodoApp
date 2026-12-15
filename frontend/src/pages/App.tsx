import Home from "../module/workspace/Home";
import Login from "../module/login-global/Login";
import { useAuth } from "../utils/hooks/use-case/common/useAuth";
import { t } from "../i18n/vi/i18n3";
import { WorkspaceContextProvider } from "../utils/hooks/use-case/workspace/WorkspaceContextProvider";

function App() {
    const { isLoading, isAuthenticated, token, user } = useAuth();

    if (isLoading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[var(--bg)] text-[13px] text-[var(--muted)]" role="status">
                <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--accent)]" />
                {t("loading")}
            </main>
        );
    }

    if (!isAuthenticated || !token) {
        return <Login />;
    }

    return <WorkspaceContextProvider key={user?.id} token={token}><Home /></WorkspaceContextProvider>;
}

export default App;
