import {
  createContext,
  useState,
  useEffect,
  type ReactNode
} from "react";
import type { AuthUser, LoginInput } from "../types/auth";
import { login as loginAPI, getMe } from "../services/auth/authAPI";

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
        const restoreUser = async () => {
            if (!token) {
                setIsLoading(false);
                return;
            }
            try {
                const response = await getMe(token);
                setUser(response.user);
            } catch (error) {
                setUser(null);
                setToken(null);
                setIsLoading(false);
                localStorage.removeItem("token");
            }   
            finally {
                setIsLoading(false);
            }
        };

        restoreUser();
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