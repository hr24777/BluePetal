import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

type UserRole = "user" | "admin";

type AuthUser = {
  name: string;
  email: string;
  role: UserRole;
};

type AuthContextType = {
  user: AuthUser | null;
  login: (
    email: string,
    password: string
  ) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
};

const AuthContext =
  createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const savedUser = localStorage.getItem(
      "bluePetalUser"
    );

    return savedUser
      ? JSON.parse(savedUser)
      : null;
  });

  const login = (
    email: string,
    password: string
  ) => {
    /*
      TEMPORARY FRONTEND LOGIN

      We will replace this with real
      backend authentication later.
    */

    if (
      email === "admin@bluepetalstudio.com" &&
      password === "admin123"
    ) {
      const adminUser: AuthUser = {
        name: "Blue Petal Admin",
        email,
        role: "admin",
      };

      setUser(adminUser);

      localStorage.setItem(
        "bluePetalUser",
        JSON.stringify(adminUser)
      );

      return true;
    }

    if (
      email === "user@example.com" &&
      password === "user123"
    ) {
      const normalUser: AuthUser = {
        name: "Blue Petal Customer",
        email,
        role: "user",
      };

      setUser(normalUser);

      localStorage.setItem(
        "bluePetalUser",
        JSON.stringify(normalUser)
      );

      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);

    localStorage.removeItem(
      "bluePetalUser"
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}