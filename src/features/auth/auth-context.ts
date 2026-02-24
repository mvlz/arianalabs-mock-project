import { createContext } from "react";

export type AuthContextType = {
    user: {
        username: string;
        first_name?: string;
        last_name?: string;
        avatar?: string;
        token?: string;
    } | null;
    login: (data: {
        username: string;
        first_name?: string;
        last_name?: string;
        avatar?: string;
        token?: string;
    }) => void;
    logout: () => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
