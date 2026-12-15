import {
  createContext,
  useState,
  useEffect,
  type ReactNode
} from "react";
import type { AuthUser, LoginInput } from "../../../../api/common/auth.dto";
import { login as loginAPI, getMe } from "../../../../api/common/auth.api";

interface AuthContextType {
    user: AuthUser | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (data: LoginInput) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    login: () => Promise.resolve(),
    logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [token, setToken] = useState<string | null>(() => {
        return localStorage.getItem("token");
    });

    useEffect(() => {
        const abort = new AbortController();
        const restoreUser = async () => {
            if (!token) {
                setIsLoading(false);
                return;
            }
            try {
                const response = await getMe(token, abort.signal);
                if (!abort.signal.aborted) setUser(response.user);
            } catch {
                if (abort.signal.aborted) return;
                setUser(null);
                setToken(null);
                localStorage.removeItem("token");
            } finally {
                if (!abort.signal.aborted) setIsLoading(false);
            }
        };

        restoreUser();
        return () => abort.abort();
    }, [token]);

    const login = async (data: LoginInput) => {
        const response = await loginAPI(data);
        setUser(response.user);
        setToken(response.token);
        localStorage.setItem("token", response.token);
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem("token");
    };

    return (
        <AuthContext.Provider value={{ user, token, isAuthenticated: !!user, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthContext;
