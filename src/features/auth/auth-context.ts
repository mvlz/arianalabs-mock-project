import { createContext } from "react";

export type AuthContextType = {
    user: any | null;
    login: (data: any) => void;
    logout: () => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);