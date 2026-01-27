import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { login as mockLogin } from "../services/mock/api";
import type { User, UserRole } from "../services/mock/data";

type AppRole = "admin" | "supplier" | "buyer";

interface AuthContextValue {
  user?: User;
  token?: string;
  role?: AppRole;
  isAuthenticating: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

interface StoredAuth {
  token: string;
  user: User;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const AUTH_STORAGE_KEY = "vlxdpro:auth";

const mapRole = (role: UserRole): AppRole => {
  switch (role) {
    case "nha_cung_cap":
      return "supplier";
    case "nguoi_mua":
      return "buyer";
    default:
      return "admin";
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | undefined>();
  const [token, setToken] = useState<string | undefined>();
  const [isAuthenticating, setIsAuthenticating] = useState(true);

  const persistState = useCallback((next?: StoredAuth) => {
    if (typeof window === "undefined") {
      return;
    }

    if (!next) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return;
    }

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      setIsAuthenticating(false);
      return;
    }

    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (raw) {
      try {
        const parsed: StoredAuth = JSON.parse(raw);
        setUser(parsed.user);
        setToken(parsed.token);
      } catch (error) {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }

    setIsAuthenticating(false);
  }, []);

  const handleLogin = useCallback(
    async (email: string, password: string) => {
      setIsAuthenticating(true);
      try {
        if (!email || !password) {
          throw new Error("Vui lòng nhập đầy đủ email và mật khẩu mô phỏng.");
        }

        const response = await mockLogin({ email, password });
        setUser(response.user);
        setToken(response.token);
        persistState({ token: response.token, user: response.user });
      } catch (error) {
        persistState(undefined);
        setUser(undefined);
        setToken(undefined);
        throw error;
      } finally {
        setIsAuthenticating(false);
      }
    },
    [persistState]
  );

  const handleLogout = useCallback(() => {
    setUser(undefined);
    setToken(undefined);
    persistState(undefined);
  }, [persistState]);

  const role = useMemo(() => (user ? mapRole(user.vaiTro) : undefined), [user]);

  const value = useMemo(
    () => ({
      user,
      token,
      role,
      isAuthenticating,
      login: handleLogin,
      logout: handleLogout,
    }),
    [user, token, role, isAuthenticating, handleLogin, handleLogout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("AuthContext chưa được cung cấp trong cây component.");
  }

  return context;
};

export type { AppRole };
